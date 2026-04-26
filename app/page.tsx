import { GrievanceTicketsContainer } from "@/components/grievance-tickets-container";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
    const supabase = await createClient();

    const { data, error } = await supabase.from("tickets").select("*");

    if (error) {
        console.error("Error fetching tickets:", error);
    }

    const tickets =
        data && data.length > 0
            ? data.map((ticket) => ({
                  ticket_id: ticket.id,
                  heading: ticket.heading,
                  content: ticket.content,
                  email: ticket.email,
                  timestamp: ticket.created_at,
                  is_closed: ticket.is_closed,
                  closed_at: ticket.closed_at,
              }))
            : [];

    return (
        <main className="min-h-screen bg-background">
            <GrievanceTicketsContainer initialTickets={tickets} />
        </main>
    );
}
