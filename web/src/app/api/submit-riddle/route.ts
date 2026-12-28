import { NextRequest, NextResponse } from 'next/server';
import getMongoClient from '@/lib/mongodb';
import { z } from 'zod';
import { Db } from 'mongodb';
import { getClientIp, invalidInput, readJson } from '@/lib/api';
import { LIMITS } from '@/lib/limits';

// Input validation schema
const RiddleSubmissionSchema = z.object({
  riddle: z.string()
    .trim()
    .min(LIMITS.riddle.min, { message: `Riddle must be at least ${LIMITS.riddle.min} characters long` })
    .max(LIMITS.riddle.max, { message: `Riddle cannot exceed ${LIMITS.riddle.max} characters` }),
  fullName: z.string()
    .trim()
    .min(LIMITS.fullName.min, { message: `Name must be at least ${LIMITS.fullName.min} characters long` })
    .max(LIMITS.fullName.max, { message: `Name cannot exceed ${LIMITS.fullName.max} characters` }),
  locale: z.enum(['en', 'np'], { message: 'Invalid locale' })
});

// Rate limiting helper (basic implementation)
async function checkRateLimit(ip: string, db: Db): Promise<boolean> {
  const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  
  const submissionsFromIP = await db.collection('riddleSubmissions').countDocuments({
    ip,
    submittedAt: { $gte: twentyFourHoursAgo }
  });

  return submissionsFromIP < 5; // Max 5 submissions per 24 hours
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  try {
    // Bad JSON and invalid fields are the sender's mistake (400), not a server error.
    const parsed = RiddleSubmissionSchema.safeParse(await readJson(request));
    if (!parsed.success) return invalidInput(parsed.error);
    const validatedData = parsed.data;

    // Connect to MongoDB
    const client = await getMongoClient();
    const db = client.db();

    // Check rate limiting
    const isAllowedToSubmit = await checkRateLimit(ip, db);
    if (!isAllowedToSubmit) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' }, 
        { status: 429 }
      );
    }

    // Sanitize and prepare data
    const sanitizedRiddle = {
      riddle: validatedData.riddle,
      fullName: validatedData.fullName,
      locale: validatedData.locale,
      submittedAt: new Date(),
      status: 'pending',
      ip,
      userAgent: request.headers.get('user-agent') || 'unknown'
    };

    // Insert riddle submission
    const result = await db.collection('riddleSubmissions').insertOne(sanitizedRiddle);

    // Return success response
    return NextResponse.json({ 
      success: true, 
      message: 'Riddle submitted successfully',
      submissionId: result.insertedId
    }, { status: 201 });

  } catch (error) {
    // Log unexpected errors
    console.error('Riddle submission error:', error);

    // Return generic error for unexpected issues
    return NextResponse.json(
      { error: 'Failed to submit riddle. Please try again.' }, 
      { status: 500 }
    );
  }
}
