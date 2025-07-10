<template>
    <!-- Settings Tab -->
    <div class="tab-content active" id="settings-tab">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-1">
                <div class="card p-6">
                    <div class="flex flex-col items-center text-center mb-6">
                        <div
                            class="w-24 h-24 rounded-full bg-primary-color flex items-center justify-center text-white text-2xl font-bold mb-4">
                            JS
                        </div>
                        <h3 class="text-xl font-bold">John Smith</h3>
                        <p class="text-gray-500">Student ID: 2023-45678</p>
                        <button class="btn-outline mt-4">Change Profile Photo</button>
                    </div>

                    <div class="border-t border-gray-200 pt-6">
                        <div class="flex items-center mb-4 cursor-pointer">
                            <i class="fas fa-user-circle w-5 text-center mr-3 text-gray-500"></i>
                            <span class="font-medium text-accent-color">Account Settings</span>
                        </div>
                        <div class="flex items-center mb-4 cursor-pointer">
                            <i class="fas fa-bell w-5 text-center mr-3 text-gray-500"></i>
                            <span>Notifications</span>
                        </div>
                        <div class="flex items-center mb-4 cursor-pointer">
                            <i class="fas fa-lock w-5 text-center mr-3 text-gray-500"></i>
                            <span>Privacy & Security</span>
                        </div>
                        <div class="flex items-center mb-4 cursor-pointer">
                            <i class="fas fa-palette w-5 text-center mr-3 text-gray-500"></i>
                            <span>Appearance</span>
                        </div>
                        <div class="flex items-center cursor-pointer">
                            <i class="fas fa-question-circle w-5 text-center mr-3 text-gray-500"></i>
                            <span>Help & Support</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="lg:col-span-2">
                <div class="card p-6">
                    <h3 class="text-xl font-bold text-accent-color mb-6">Account Settings</h3>

                    <form>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label class="form-label" for="first-name">First Name</label>
                                <input type="text" id="first-name" class="form-input" value="John">
                            </div>

                            <div>
                                <label class="form-label" for="last-name">Last Name</label>
                                <input type="text" id="last-name" class="form-input" value="Smith">
                            </div>
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label class="form-label" for="email">Email Address</label>
                                <input type="email" id="email" class="form-input" value="john.smith@example.com">
                            </div>

                            <div>
                                <label class="form-label" for="phone">Phone Number</label>
                                <input type="tel" id="phone" class="form-input" value="(555) 123-4567">
                            </div>
                        </div>

                        <div class="mb-6">
                            <label class="form-label" for="address">Address</label>
                            <input type="text" id="address" class="form-input" value="123 University Ave">
                        </div>

                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            <div>
                                <label class="form-label" for="city">City</label>
                                <input type="text" id="city" class="form-input" value="College Town">
                            </div>

                            <div>
                                <label class="form-label" for="state">State</label>
                                <input type="text" id="state" class="form-input" value="CA">
                            </div>

                            <div>
                                <label class="form-label" for="zip">ZIP Code</label>
                                <input type="text" id="zip" class="form-input" value="90210">
                            </div>
                        </div>

                        <div class="border-t border-gray-200 pt-6 mt-6">
                            <h4 class="text-lg font-bold text-accent-color mb-4">Change Password</h4>

                            <div class="mb-6">
                                <label class="form-label" for="current-password">Current Password</label>
                                <input type="password" id="current-password" class="form-input"
                                    placeholder="Enter current password">
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label class="form-label" for="new-password">New Password</label>
                                    <input type="password" id="new-password" class="form-input"
                                        placeholder="Enter new password">
                                </div>

                                <div>
                                    <label class="form-label" for="confirm-password">Confirm New Password</label>
                                    <input type="password" id="confirm-password" class="form-input"
                                        placeholder="Confirm new password">
                                </div>
                            </div>
                        </div>

                        <div class="border-t border-gray-200 pt-6 mt-6">
                            <h4 class="text-lg font-bold text-accent-color mb-4">Notification Preferences</h4>

                            <div class="space-y-4">
                                <div class="flex items-center justify-between">
                                    <div>
                                        <h5 class="font-medium">Email Notifications</h5>
                                        <p class="text-sm text-gray-500">Receive emails about your account activity</p>
                                    </div>
                                    <label class="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" class="sr-only peer" checked>
                                        <div
                                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-color">
                                        </div>
                                    </label>
                                </div>

                                <div class="flex items-center justify-between">
                                    <div>
                                        <h5 class="font-medium">SMS Notifications</h5>
                                        <p class="text-sm text-gray-500">Receive text messages for important updates</p>
                                    </div>
                                    <label class="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" class="sr-only peer">
                                        <div
                                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-color">
                                        </div>
                                    </label>
                                </div>

                                <div class="flex items-center justify-between">
                                    <div>
                                        <h5 class="font-medium">Browser Notifications</h5>
                                        <p class="text-sm text-gray-500">Receive notifications in your browser</p>
                                    </div>
                                    <label class="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" class="sr-only peer" checked>
                                        <div
                                            class="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-color">
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        <div class="flex justify-end mt-8">
                            <button type="button" class="btn-outline mr-3">Cancel</button>
                            <button type="submit" class="btn-primary">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>

</style>