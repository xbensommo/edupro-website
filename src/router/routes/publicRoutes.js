// @src/router/routes/publicRoutes.js

const SITE_URL = 'https://www.eduprolic.com'
const DEFAULT_OG_IMAGE = `${SITE_URL}/favicon-16x16.jpg`

export const publicRoutes = (lazy) => ({
    path: '/',
    component: lazy('PublicLayout'),
    meta: {
        title: 'EduPro LIC Namibia | Academic Support, Innovation & Student Success',
        description:
            'EduPro LIC helps students and professionals in Namibia with academic support, innovation-driven learning, registration guidance, and practical educational services.',
        canonical: SITE_URL,
        keywords: [
            'EduPro LIC',
            'EduProLIC',
            'Namibia education',
            'academic support Namibia',
            'student support Namibia',
            'learning innovation Namibia',
            'registration support',
            'study support',
            'education consultancy Namibia'
        ].join(', '),
        ogTitle: 'EduPro LIC Namibia | Academic Support, Innovation & Student Success',
        ogDescription:
            'Academic support, innovation-driven learning, and student-focused educational services in Namibia.',
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        requiresAuth: false,
        guestOnly: true
    },

    children: [
        {
            path: '',
            name: 'PublicPage',
            component: lazy('Index', 'public'),
            meta: {
                title: 'EduPro LIC Namibia | Academic Excellence Made Easier',
                description:
                    'Discover EduPro LIC in Namibia for academic support, student-focused services, innovation-led learning, and professional educational assistance.',
                canonical: `${SITE_URL}/`,
                keywords:
                    'EduPro LIC homepage, Namibia academic support, education services Namibia, student help Namibia',
                ogTitle: 'EduPro LIC Namibia | Academic Excellence Made Easier',
                ogDescription:
                    'Student-focused academic support and innovation-led educational services in Namibia.',
                ogType: 'website',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },
        {
            path: 'booking',
            name: 'Success',
            component: lazy('BookingWizard', 'public'),
            meta: {
                title: 'Book a Session | EduPro LIC Namibia',
                description:
                    'Complete your EduPro LIC booking or registration request for academic support and educational services in Namibia.',
                canonical: `${SITE_URL}/booking`,
                keywords:
                    'EduPro booking, EduPro registration, academic booking Namibia, student consultation Namibia',
                ogTitle: 'Book a Session | EduPro LIC Namibia',
                ogDescription:
                    'Start your booking or registration with EduPro LIC for trusted educational support.',
                ogType: 'website',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'products',
            name: 'Products',
            component: lazy('Products', 'e-commerce'),
            meta: {
                title: 'EduPro LIC Products & Merchandise',
                description:
                    'Browse EduPro LIC products and branded merchandise available for students, supporters, and the wider community.',
                canonical: `${SITE_URL}/products`,
                keywords:
                    'EduPro products, EduPro merchandise, EduProLIC branded items, Namibia educational merchandise',
                ogTitle: 'EduPro LIC Products & Merchandise',
                ogDescription:
                    'Explore EduPro LIC products and branded merchandise.',
                ogType: 'product.group',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'our-legacy',
            name: 'AboutUs',
            component: lazy('About', 'public'),
            meta: {
                title: 'About EduPro LIC | Our Mission, Legacy & Vision',
                description:
                    'Learn more about EduPro LIC, our mission, our innovation legacy, and our commitment to educational support and student success in Namibia.',
                canonical: `${SITE_URL}/our-legacy`,
                keywords:
                    'About EduPro LIC, EduPro mission, EduPro legacy, Namibia education organisation',
                ogTitle: 'About EduPro LIC | Our Mission, Legacy & Vision',
                ogDescription:
                    'Discover the story, mission, and educational impact behind EduPro LIC.',
                ogType: 'article',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },
        {
            path: 'vacancies',
            name: 'Vacancy',
            component: lazy('Vacancy', 'public'),
            meta: {
                title: 'An Opportunity to work | EduPro Learning & Innovation Center',
                description:
                    'Learn more about EduPro LIC, our mission, our innovation legacy, and our commitment to educational support and student success in Namibia.',
                canonical: `${SITE_URL}/our-legacy`,
                keywords:
                    'Work at EduPro LIC, EduPro vacancy, EduPro work, Namibia opportunity',
                ogTitle: 'EduPro LIC | Available vacancy, Work',
                ogDescription:
                    'Discover the opportunities, and work to make an impact ',
                ogType: 'article',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'reviews',
            name: 'Testmonials',
            component: lazy('Reviews', 'public'),
            meta: {
                title: 'EduPro LIC Reviews & Testimonials',
                description:
                    'Read what students and clients say about EduPro LIC and the educational support experience we provide in Namibia.',
                canonical: `${SITE_URL}/reviews`,
                keywords:
                    'EduPro reviews, EduPro testimonials, student reviews Namibia, educational support feedback',
                ogTitle: 'EduPro LIC Reviews & Testimonials',
                ogDescription:
                    'See trusted reviews and testimonials from EduPro LIC students and clients.',
                ogType: 'website',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'services',
            name: 'ServicesOverview',
            component: lazy('serviceOverview', 'public'),
            meta: {
                title: 'EduPro LIC Services | Academic Programs & Support',
                description:
                    'Explore EduPro LIC services, academic programs, support options, and innovation-focused educational solutions in Namibia.',
                canonical: `${SITE_URL}/services`,
                keywords:
                    'EduPro services, academic programs Namibia, student support services, learning support Namibia',
                ogTitle: 'EduPro LIC Services | Academic Programs & Support',
                ogDescription:
                    'Explore academic programs, educational support, and innovation-focused services from EduPro LIC.',
                ogType: 'website',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'services/:slug',
            name: 'ServiceDetail',
            component: lazy('serviceDetails', 'public'),
            meta: {
                title: 'EduPro LIC Service Details',
                description:
                    'View detailed information about EduPro LIC services, offerings, and educational support solutions.',
                canonical: `${SITE_URL}/services`,
                keywords:
                    'EduPro service details, academic support details, education services Namibia',
                ogTitle: 'EduPro LIC Service Details',
                ogDescription:
                    'Detailed overview of EduPro LIC service offerings and educational solutions.',
                ogType: 'article',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow'
            }
        },

        {
            path: 'privacy-policy',
            name: 'PrivacyPolicy',
            component: lazy('PrivacyPolicy'),
            meta: {
                title: 'Privacy Policy | EduPro LIC Namibia',
                description:
                    'Read the EduPro LIC privacy policy to understand how personal data is collected, used, and protected.',
                canonical: `${SITE_URL}/privacy-policy`,
                keywords:
                    'EduPro privacy policy, EduProLIC data privacy, Namibia privacy policy',
                ogTitle: 'Privacy Policy | EduPro LIC Namibia',
                ogDescription:
                    'Understand how EduPro LIC handles and protects user data.',
                ogType: 'website',
                ogImage: DEFAULT_OG_IMAGE,
                robots: 'index, follow',
                requiresAuth: false,
                layout: 'LegalLayout'
            }
        }
    ]
})