"use client";

import { GrievanceTickets, TicketCardInterface } from "./grievance-ticket";

interface GrievanceTicketsContainerProps {
    initialTickets?: TicketCardInterface[];
}

export function GrievanceTicketsContainer({
    initialTickets,
}: GrievanceTicketsContainerProps) {
    const handleClose = async (ticketId: number) => {
        // TODO: Add your code here to handle closing a ticket
        // Example: Make API call to update ticket status
    };

    const handleDelete = async (ticketId: number) => {
        // TODO: Add your code here to handle deleting a ticket
        // Example: Make API call to delete the ticket from database
    };

    return (
        <GrievanceTickets
            initialTickets={initialTickets}
            onClose={handleClose}
            onDelete={handleDelete}
        />
    );
}
