"use client";

import { Navbar } from "@/components/Navbar";

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 container max-w-screen-2xl px-4 py-8 sm:px-8 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <header className="mb-8">
            <h1 className="text-3xl font-black tracking-tighter text-foreground sm:text-4xl">
              Your <span className="text-primary">Profile</span>
            </h1>
            <p className="mt-2 text-muted-foreground">
              Manage your account and preferences.
            </p>
          </header>

          <div className="glass rounded-3xl p-12 overflow-hidden shadow-2xl shadow-primary/5 flex flex-col items-center justify-center text-center">
            <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center mb-6">
              <svg className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">Profile System Migrating</h2>
            <p className="text-muted-foreground max-w-md">
              We are currently updating our authentication system to provide a better experience. Your profile settings will be available shortly.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
