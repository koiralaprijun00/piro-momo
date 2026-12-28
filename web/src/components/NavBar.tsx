'use client'

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
// Locale-aware Link: '/spend' becomes '/en/spend' or '/np/spend' (no redirect).
import { Link } from '@/i18n/navigation';
import LocaleSwitcher from "./LocaleSwitcher"
import NavBarShareButton from "./NavShareButton" // Import the share button component
import { useLocale, useTranslations } from 'next-intl';
import { FaTwitter, FaUser } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri';
import { BiChevronDown } from 'react-icons/bi';
import { useAuth } from '@/context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { allGameStorageKeys, clearSaved } from '@/lib/storage';

const Navbar = () => {
    const t = useTranslations('Translations');
    const isNepali = useLocale() === 'np';
    // Only one menu is open at a time: the mobile menu, the "More games" dropdown or the
    // account menu. Opening one closes the others; Escape or a click outside closes it.
    const [openMenu, setOpenMenu] = useState<'main' | 'games' | 'user' | null>(null);
    const isMenuOpen = openMenu === 'main';
    const isDropdownOpen = openMenu === 'games';
    const isUserMenuOpen = openMenu === 'user';
    const closeMenus = () => setOpenMenu(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const navRef = useRef<HTMLElement | null>(null);
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const dropdownRef = useRef<HTMLDivElement | null>(null);
    const dropdownButtonRef = useRef<HTMLButtonElement | null>(null);
    const userMenuRef = useRef<HTMLDivElement | null>(null);
    const userMenuButtonRef = useRef<HTMLButtonElement | null>(null);
    const { user } = useAuth();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
         
        setIsMounted(true);
    }, []);

    const toggleMenu = () => setOpenMenu((current) => (current === 'main' ? null : 'main'));
    const toggleDropdown = () => setOpenMenu((current) => (current === 'games' ? null : 'games'));
    const toggleUserMenu = () => setOpenMenu((current) => (current === 'user' ? null : 'user'));

    const handleSignOut = async () => {
        try {
            // This device's progress is cleared below, to keep it out of the next account. So
            // save it to this account first; the profile page is the only other place that does.
            // Loaded only now, because it brings in the database code that no other page needs.
            const isSaved = !user || (await import('@/lib/userStats')
                .then(({ syncLocalDataToFirestore }) => syncLocalDataToFirestore(user.uid))
                .catch(() => false));
            if (!isSaved && !window.confirm(t('signOutUnsaved'))) return;

            await signOut(auth);
            // Only after signing out worked: a failed sign-out must not lose anything.
            allGameStorageKeys().forEach(clearSaved);
            closeMenus();
            window.location.reload(); // Reload to ensure clean state
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    // Close the open menu on a click outside it (or its button), or on Escape.
    useEffect(() => {
        if (!openMenu) return;
        const [panel, button] = {
            main: [menuRef, buttonRef],
            games: [dropdownRef, dropdownButtonRef],
            user: [userMenuRef, userMenuButtonRef],
        }[openMenu];

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (panel.current?.contains(target) || button.current?.contains(target)) return;
            setOpenMenu(null);
        };
        const handleEscKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpenMenu(null);
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscKey);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscKey);
        };
    }, [openMenu]);

    // Publish the navbar's height as --nav-height, so content that sticks to the top
    // (like the Spend page's budget box) can sit just below it. The height changes
    // with screen width, because the links wrap on tablets.
    useEffect(() => {
        const nav = navRef.current;
        if (!nav) return;
        const root = document.documentElement;
        const update = () => root.style.setProperty('--nav-height', `${nav.offsetHeight}px`);
        update();
        const observer = new ResizeObserver(update);
        observer.observe(nav);
        return () => observer.disconnect();
    }, []);

    // Focus management for mobile menu
    useEffect(() => {
        if (isMenuOpen && menuRef.current) {
            const firstFocusableElement = menuRef.current.querySelector('a');
            if (firstFocusableElement) {
                (firstFocusableElement as HTMLElement).focus();
            }
        }
    }, [isMenuOpen]);

    // Link classes for both desktop and mobile
    const linkClasses = "text-gray-600 hover:text-orange-500 hover:bg-orange-50 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200";

    // Main nav links (first 8 items)
    const mainNavLinks = [
        { href: "/spend", label: t('spendBinodTitle') },
        { href: "/guess-festival", label: t('games.guessFestival.title') },
        { href: "/kings-of-nepal", label: t('kingsOfNepal.title') },
        { href: "/name-districts", label: t('nameDistrictTitle') },
        { href: "/yo-ki-tyo", label: t('wouldYouRather.title') || 'Would You Rather' },
        { href: "/general-knowledge", label: t('nepalGk.titleshort') || 'Nepal GK Quiz' },
        { href: "/chineu-ta", label: t('logoQuiz.title')},
        { href: "/first-of-nepal", label: t('firstofNepalTitle') || 'Firsts of Nepal'}
    ];

    // Dropdown links (extra games)
    const dropdownLinks = [
        { href: "/mandir-chineu", label: t('games.guessTemple.title') },
        { href: "/gau-khane-katha", label: t('RiddlesGame.title')},
        { href: "/date-converter", label: t('nepaliDateConverterTitle') || 'Date Converter' },
        { href: "/life-checklist", label: t('nepalChecklist.navbarTitle') },
        { href: "/guess-the-word", label: isNepali ? 'शब्द चिन्नुहोस्' : 'Guess the Word' },
    ];

    // All links for mobile menu
    // Reading pages (lists with answers), under a divider in "More Games". They also sit
    // in the mobile menu, which is in every page's HTML, so Google finds them site-wide.
    const readingHeading = isNepali ? 'सूची र उत्तर' : 'Lists & answers';
    const readingLinks = [
        { href: "/gau-khane-katha-with-answers", label: isNepali ? 'उत्तरसहित गाउँखाने कथा' : 'Riddles with Answers' },
        { href: "/nepal-gk-questions", label: isNepali ? 'सामान्य ज्ञान प्रश्नोत्तर' : 'Nepal GK Questions' },
        { href: "/districts-of-nepal", label: isNepali ? 'नेपालका ७७ जिल्ला' : '77 Districts of Nepal' },
        { href: "/kings-of-nepal/about", label: isNepali ? 'नेपालका राजाहरूको सूची' : 'List of Kings of Nepal' },
    ];

    const allLinks = [...mainNavLinks, ...dropdownLinks];

    return (
        <nav ref={navRef} className="bg-white shadow-sm sticky top-0 z-50 mt-4 ">
            <div className="container mx-auto md:px-0 px-4 py-2">
                {/* Top Row: Logo, Brand Name, Locale Switcher, Twitter Link (all screens) */}
                <div className="flex items-center justify-between">
                    {/* Left: Logo and Brand Name */}
                    <Link href="/" className="flex items-center group" aria-label="Piromomo Home">
                        <Image 
                            src="/jhol-momo.png" 
                            alt="Piromomo Logo" 
                            width={50} 
                            height={50} 
                            className="mr-2 ml-2 transform group-hover:scale-110 transition-transform duration-200" 
                            priority
                        />
                    </Link>

                    {/* Right: Locale Switcher, Twitter Link, and Hamburger (Hamburger only on mobile) */}
                    <div className="flex items-center space-x-4">
                        <LocaleSwitcher aria-label={t('switchLanguage') || 'Switch language'} />
                        <Link 
                            href="https://x.com/kastopiromomo" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-gray-500 hover:text-orange-500 transition-colors duration-200"
                            aria-label="Twitter"
                        >
                            <FaTwitter className="text-xl" />
                        </Link>
                        <Link 
                            href="https://www.instagram.com/kastopiromomo/" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-gray-500 hover:text-orange-500 transition-colors duration-200"
                            aria-label="Instagram"
                        >
                            <FaInstagram className="text-xl" />
                        </Link>
                        
                        {/* Share Button Component */}
                        <NavBarShareButton />

                        {/* Auth Buttons - Desktop */}
                        <div className="hidden md:flex items-center space-x-2">
                            {!isMounted ? (
                                // Render a placeholder or nothing during server-side rendering/initial hydration to avoid mismatch
                                <div className="w-[140px] h-[36px]"></div> 
                            ) : user ? (
                                <div className="relative">
                                    <button
                                        ref={userMenuButtonRef}
                                        onClick={toggleUserMenu}
                                        className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors duration-200 px-3 py-2 rounded-md hover:bg-orange-50"
                                        aria-expanded={isUserMenuOpen}
                                        aria-haspopup="true"
                                    >
                                        <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-medium">
                                            {user.displayName?.[0]?.toUpperCase() || user.email?.[0]?.toUpperCase() || 'U'}
                                        </div>
                                        <BiChevronDown className={`transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    
                                    {isUserMenuOpen && (
                                        <div 
                                            ref={userMenuRef}
                                            className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10"
                                        >
                                            <Link
                                                href="/profile"
                                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                                                onClick={closeMenus}
                                            >
                                                Profile
                                            </Link>
                                            <button
                                                onClick={handleSignOut}
                                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                                            >
                                                Sign Out
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <>
                                    <Link
                                        href="/auth/signin"
                                        className="group flex items-center text-gray-500 hover:text-orange-500 transition-all duration-200 px-2 py-2 rounded-md hover:bg-orange-50"
                                        aria-label="Sign In"
                                    >
                                        <FaUser className="text-lg" />
                                        <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-500 ease-in-out whitespace-nowrap">
                                            <span className="ml-2 text-sm font-medium">Sign In</span>
                                        </span>
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Hamburger menu button - visible only on mobile */}
                        <button 
                            ref={buttonRef}
                            className="md:hidden text-gray-600 hover:text-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-md p-1"
                            onClick={toggleMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-menu"
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        >
                            {isMenuOpen ? (
                                <RiCloseLine className="w-6 h-6" />
                            ) : (
                                <RiMenu3Line className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center justify-start space-x-1 mt-3 xl:mt-2 xl:justify-start">
                    {/* Main nav links */}
                    {mainNavLinks.map((link, index) => (
                        <Link 
                            key={index} 
                            href={link.href} 
                            className={linkClasses}
                        >
                            {link.label}
                        </Link>
                    ))}
                    
                    {/* Dropdown for additional games */}
                    {dropdownLinks.length > 0 && (
                        <div className="relative">
                            <button
                                ref={dropdownButtonRef}
                                onClick={toggleDropdown}
                                className={`${linkClasses} flex items-center`}
                                aria-expanded={isDropdownOpen}
                                aria-haspopup="true"
                            >
                                {t('moreGames') || 'More Games'} 
                                <BiChevronDown className={`ml-1 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            
                            {/* Dropdown menu */}
                            {isDropdownOpen && (
                                <div 
                                    ref={dropdownRef}
                                    className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-10"
                                >
                                    {dropdownLinks.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.href}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                                            onClick={closeMenus}
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                    <div className="border-t border-gray-100 my-1"></div>
                                    <p className="px-4 pt-1 pb-0.5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                        {readingHeading}
                                    </p>
                                    {readingLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-500"
                                            onClick={closeMenus}
                                        >
                                            {link.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile menu - visible only when hamburger is clicked */}
                <div 
                    id="mobile-menu"
                    ref={menuRef}
                    className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-lg z-50 transform transition-all duration-200 ${
                        isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'
                    }`}
                >
                <div className="container mx-auto px-4 py-4">
                        <div className="flex flex-col space-y-1">
                            {/* Auth buttons in mobile menu */}
                            {!isMounted ? null : user ? (
                                <>
                                    <Link 
                                        href="/profile"
                                        className="flex items-center text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200"
                                        onClick={closeMenus}
                                    >
                                        <FaUser className="mr-3 text-gray-400" />
                                        Profile
                                    </Link>
                                    <button
                                        onClick={() => {
                                            handleSignOut();
                                            closeMenus();
                                        }}
                                        className="flex items-center text-left text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200"
                                    >
                                        <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                        </svg>
                                        Sign Out
                                    </button>
                                    <div className="border-t border-gray-100 my-2"></div>
                                </>
                            ) : (
                                <>
                                    <Link 
                                        href="/auth/signin"
                                        className="flex items-center text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200"
                                        onClick={closeMenus}
                                    >
                                        <FaUser className="mr-3 text-gray-400" />
                                        Sign In / Sign Up
                                    </Link>
                                    <div className="border-t border-gray-100 my-2"></div>
                                </>
                            )}
                            {/* Show all links in mobile menu */}
                            {allLinks.map((link, index) => (
                                <Link 
                                    key={index}
                                    href={link.href} 
                                    className="text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200"
                                    onClick={closeMenus}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="border-t border-gray-100 my-2"></div>
                            <p className="px-3 pt-1 text-xs font-semibold uppercase tracking-wide text-gray-400">
                                {readingHeading}
                            </p>
                            {readingLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-3 py-3 rounded-lg text-base font-medium transition-all duration-200"
                                    onClick={closeMenus}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar