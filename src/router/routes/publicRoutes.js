// @src/router/routes/publicRoutes.js

export const publicRoutes = (lazy) => ({
	path: '/',
	component: lazy('PublicLayout'),
	meta: {
		title: 'Namibian| EduPro LIC',
		requiresAuth: false, 
		guestOnly: true
	},

	children: [
		{
			path: '',
			name: 'PublicPage',
			component: lazy('Index', 'public'),
		},
		{
            path: 'booking',
            name: 'Success',
            component: lazy('BookingWizard', 'public'),
            meta: { title: 'Registration Complete | EduPro' }
        },

        {
            path: 'products',
            name: 'Products',
            component: lazy('Products', 'e-commerce'),
            meta: { title: 'Products for sale | EduPro' }
        },
        
        {
            path: 'our-legacy', // Changed from 'about' to sound more established/editorial
            name: 'AboutUs',
            component: lazy('About', 'public'),
            meta: { title: 'Our Mission & Innovation Legacy' }
        },
        
        /*{
            path: 'investment', // Changed from 'fees' to 'investment' for premium branding
            name: 'PricingView',
            component: lazy('PricingView', 'public'),
            meta: { title: 'Program Investment & Scholarships' }
        },*/

        /* Developer Note: Kept the structure but renamed internal name 
           to be more professional than 'adfasf' 
        */
       /* { 
            path: 'directory', 
            name: 'UserDirectory', 
            component: lazy('Clients', 'admin'),
            meta: { title: "Innovation Community" }
        },
    
        {
            path: 'inquiries',
            name: 'faq',
            component: lazy('FaqView', 'public'),
            meta: { title: 'Common Inquiries' }
        },

        {
            path: 'terms',
            name: 'legal',
            component: lazy('LegalView', 'public'),
            meta: { title: 'Institutional Terms' }
        },

        {
            path: 'connect', // Changed from 'contact' to 'connect'
            name: 'ContactUs',
            component: lazy('ContactView', 'public'),
            meta: { title: 'Connect with our Innovation Lab' }
        },

        {
            path: 'programs', // Renamed from 'services' to 'programs' for Edu focus
            name: 'ServicesOverview',
            component: lazy('ServiceOverview', 'services'),
            meta: { title: 'Academic Programs & Innovation Tracks' }
        },

        {
            path: 'programs/:slug',
            name: 'ServiceDetail',
            component: lazy('ServiceDetails', 'services')
        },
        
        {
            path: 'privacy-policy',
            name: 'PrivacyPolicy',
            component: lazy('Privacy', 'public'),
            meta: {
                title: 'Data Privacy | EduPro Learning Center',
                requiresAuth: false,
                layout: 'LegalLayout'
            }
        },*/

	]
});