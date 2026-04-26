"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { logout } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import type { User } from "@supabase/supabase-js";

export function UserHeader() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const supabase = createClient();

        // Get initial user state
        const getUser = async () => {
            try {
                const {
                    data: { user },
                } = await supabase.auth.getUser();
                setUser(user);
            } catch (error) {
                console.error("Error fetching user:", error);
            } finally {
                setLoading(false);
            }
        };

        getUser();

        // Listen to auth state changes
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => {
            subscription?.unsubscribe();
        };
    }, []);

    if (loading) {
        return (
            <div className="flex items-center gap-4 px-6 py-4 bg-muted/50">
                <div className="h-5 w-40 bg-muted rounded animate-pulse" />
            </div>
        );
    }

    return (
        <div className="flex items-center justify-between px-6 py-4 bg-muted/50 border-b">
            <div className="flex items-center gap-2">
                {user ? (
                    <>
                        <span className="text-sm font-medium text-muted-foreground">
                            Logged in as:
                        </span>
                        <span className="text-sm font-semibold">
                            {user.email}
                        </span>
                    </>
                ) : (
                    <span className="text-sm text-muted-foreground">
                        Not logged in
                    </span>
                )}
            </div>
            {user && (
                <form action={logout}>
                    <Button variant="outline" size="sm" type="submit">
                        Logout
                    </Button>
                </form>
            )}
        </div>
    );
}
