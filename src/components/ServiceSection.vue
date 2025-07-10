<template>
    <!-- Services Section -->
    <section class="py-20 bg-white">
        <div class="container mx-auto px-4">
            <h2 class="playfair text-3xl md:text-5xl text-[#825E3F] font-bold text-center mb-12 text-[#825E3F]">
                Our Quality Services
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Service 1: Editing & Proofreading -->
                <div class="bg-blue-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all">
                    <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4">Academic Editing & Proofreading</h3>
                    <ul class="list-disc pl-5 space-y-2 text-gray-600">
                        <li>Undergraduate & Postgraduate Work</li>
                        <li>Grammar, formatting, and clarity review</li>
                        <li>In-text citation verification</li>
                        <li>Reference list validation</li>
                        <li>Journal submission support</li>
                    </ul>
                </div>

                <!-- Service 2: Seminars & Workshops -->
                <div class="bg-green-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all">
                    <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4">Seminars & Workshops</h3>
                    <ul class="list-disc pl-5 space-y-2 text-gray-600">
                        <li>Academic writing & research skills</li>
                        <li>Digital literacy training</li>
                        <li>Cybersecurity workshops</li>
                        <li>Online/in-person options</li>
                        <li>All age groups catered</li>
                    </ul>
                </div>

                <!-- Service 3: Tutoring Services -->
                <div class="bg-purple-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all">
                    <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4">Tutoring Services</h3>
                    <div class="space-y-4">
                        <div>
                            <h4 class="font-medium mb-2">Primary/Secondary</h4>
                            <ul class="list-disc pl-5 space-y-1 text-gray-600">
                                <li>Personalized subject tutoring</li>
                                <li>Foundation skill building</li>
                                <li>Performance improvement</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-medium mb-2">Tertiary Students</h4>
                            <ul class="list-disc pl-5 space-y-1 text-gray-600">
                                <li>University course support</li>
                                <li>Group & individual sessions</li>
                                <li>Online/face-to-face options</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <!-- Service 4: Computer Classes -->
                <div class="bg-orange-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all">
                    <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4">Computer Classes</h3>
                    <ul class="list-disc pl-5 space-y-2 text-gray-600">
                        <li>Basic computer literacy</li>
                        <li>Typing & internet research</li>
                        <li>Educational software training</li>
                        <li>Holiday/weekend classes</li>
                        <li>Child-friendly curriculum</li>
                    </ul>
                </div>

                <!-- Service 5: Community Programs -->
                <div class="bg-teal-50 p-6 rounded-lg shadow-md hover:transform hover:-translate-y-2 transition-all">
                    <div class="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                        <svg class="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                    <h3 class="text-xl font-semibold mb-4">Community Programs</h3>
                    <ul class="list-disc pl-5 space-y-2 text-gray-600">
                        <li>Career planning sessions</li>
                        <li>Mentorship initiatives</li>
                        <li>Digital literacy outreach</li>
                        <li>Underserved community support</li>
                        <li>Customized local programs</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>