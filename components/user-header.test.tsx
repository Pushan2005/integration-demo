import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { UserHeader } from "./user-header";

// Mock Supabase client
vi.mock("@/lib/supabase/client", () => ({
    createClient: vi.fn(() => ({
        auth: {
            getUser: vi.fn(),
            onAuthStateChange: vi.fn(),
        },
    })),
}));

// Mock next-auth actions
vi.mock("@/app/login/actions", () => ({
    logout: vi.fn(),
}));

describe("UserHeader Component", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("should render loading skeleton initially", async () => {
        const { createClient } = await import("@/lib/supabase/client");
        vi.mocked(createClient).mockReturnValue({
            auth: {
                getUser: vi.fn(
                    () =>
                        new Promise((resolve) =>
                            setTimeout(
                                () => resolve({ data: { user: null } }),
                                100,
                            ),
                        ),
                ),
                onAuthStateChange: vi.fn(() => ({
                    data: { subscription: null },
                })),
            },
        } as any);

        render(<UserHeader />);
        // Check for the skeleton loading div with specific class
        const skeleton = document.querySelector(".animate-pulse");
        expect(skeleton).toBeInTheDocument();
    });

    it('should display "Not logged in" when no user', async () => {
        const { createClient } = await import("@/lib/supabase/client");
        vi.mocked(createClient).mockReturnValue({
            auth: {
                getUser: vi.fn(() => Promise.resolve({ data: { user: null } })),
                onAuthStateChange: vi.fn(() => ({
                    data: { subscription: { unsubscribe: vi.fn() } },
                })),
            },
        } as any);

        render(<UserHeader />);

        await waitFor(() => {
            expect(screen.getByText("Not logged in")).toBeInTheDocument();
        });
    });

    it("should display user email when logged in", async () => {
        const mockUser = {
            id: "123",
            email: "test@example.com",
            user_metadata: {},
        };

        const { createClient } = await import("@/lib/supabase/client");
        vi.mocked(createClient).mockReturnValue({
            auth: {
                getUser: vi.fn(() =>
                    Promise.resolve({ data: { user: mockUser } }),
                ),
                onAuthStateChange: vi.fn(() => ({
                    data: { subscription: { unsubscribe: vi.fn() } },
                })),
            },
        } as any);

        render(<UserHeader />);

        await waitFor(() => {
            expect(screen.getByText("Logged in as:")).toBeInTheDocument();
            expect(screen.getByText("test@example.com")).toBeInTheDocument();
        });
    });

    it("should show logout button only when user is logged in", async () => {
        const mockUser = {
            id: "123",
            email: "test@example.com",
            user_metadata: {},
        };

        const { createClient } = await import("@/lib/supabase/client");
        vi.mocked(createClient).mockReturnValue({
            auth: {
                getUser: vi.fn(() =>
                    Promise.resolve({ data: { user: mockUser } }),
                ),
                onAuthStateChange: vi.fn(() => ({
                    data: { subscription: { unsubscribe: vi.fn() } },
                })),
            },
        } as any);

        render(<UserHeader />);

        await waitFor(() => {
            const logoutButton = screen.getByRole("button", {
                name: /logout/i,
            });
            expect(logoutButton).toBeInTheDocument();
        });
    });

    it("should not show logout button when not logged in", async () => {
        const { createClient } = await import("@/lib/supabase/client");
        vi.mocked(createClient).mockReturnValue({
            auth: {
                getUser: vi.fn(() => Promise.resolve({ data: { user: null } })),
                onAuthStateChange: vi.fn(() => ({
                    data: { subscription: { unsubscribe: vi.fn() } },
                })),
            },
        } as any);

        render(<UserHeader />);

        await waitFor(() => {
            const logoutButton = screen.queryByRole("button", {
                name: /logout/i,
            });
            expect(logoutButton).not.toBeInTheDocument();
        });
    });
});
