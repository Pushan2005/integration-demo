"use client";

import { useState } from "react";
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { Badge } from "@/components/ui/badge";
import { Trash2, X } from "lucide-react";

export interface TicketCardInterface {
    is_closed: boolean;
    email: string;
    heading: string;
    content: string;
    timestamp: string;
    ticket_id: number;
    closed_at?: string | null;
}

interface GrievanceTicketsProps {
    initialTickets?: TicketCardInterface[];
    onClose?: (ticketId: number) => void;
    onDelete?: (ticketId: number) => void;
}

const INITIAL_TICKETS: TicketCardInterface[] = [
    {
        ticket_id: 1,
        email: "john.smith@example.com",
        heading: "Damaged Product",
        content: "Received a damaged laptop screen",
        is_closed: false,
        timestamp: "2024-04-20",
        closed_at: null,
    },
    {
        ticket_id: 2,
        email: "sarah.johnson@example.com",
        heading: "Delayed Delivery",
        content: "Order not delivered within promised timeframe",
        is_closed: false,
        timestamp: "2024-04-19",
        closed_at: null,
    },
    {
        ticket_id: 3,
        email: "mike.davis@example.com",
        heading: "Billing Issue",
        content: "Charged twice for the same order",
        is_closed: false,
        timestamp: "2024-04-18",
        closed_at: null,
    },
    {
        ticket_id: 4,
        email: "emma.wilson@example.com",
        heading: "Defective Item",
        content: "Keyboard keys not working properly",
        is_closed: true,
        timestamp: "2024-04-17",
        closed_at: "2024-04-17T12:00:00Z",
    },
];

const getStatusColor = (isClosed: boolean) => {
    return !isClosed
        ? "bg-blue-100 text-blue-800"
        : "bg-gray-100 text-gray-800";
};

export function GrievanceTickets({
    initialTickets,
    onClose,
    onDelete,
}: GrievanceTicketsProps) {
    const [tickets, setTickets] = useState<TicketCardInterface[]>(
        initialTickets && initialTickets.length > 0
            ? initialTickets
            : INITIAL_TICKETS,
    );

    const handleCloseTicket = (ticketId: number) => {
        setTickets((prev) =>
            prev.map((ticket) =>
                ticket.ticket_id === ticketId
                    ? {
                          ...ticket,
                          is_closed: true,
                          closed_at: new Date().toISOString(),
                      }
                    : ticket,
            ),
        );
        onClose?.(ticketId);
    };

    const handleDeleteTicket = (ticketId: number) => {
        setTickets((prev) =>
            prev.filter((ticket) => ticket.ticket_id !== ticketId),
        );
        onDelete?.(ticketId);
    };

    return (
        <div className="w-full max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">
                Customer Grievance Tickets
            </h1>

            <div className="space-y-2">
                {tickets.map((ticket) => (
                    <ContextMenu key={ticket.ticket_id}>
                        <ContextMenuTrigger asChild>
                            <div className="border rounded-lg p-4 hover:bg-gray-50 cursor-context-menu transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="font-mono text-sm font-semibold text-gray-600">
                                                TKT-
                                                {String(
                                                    ticket.ticket_id,
                                                ).padStart(3, "0")}
                                            </span>
                                            <Badge
                                                className={getStatusColor(
                                                    ticket.is_closed,
                                                )}
                                            >
                                                {ticket.is_closed
                                                    ? "CLOSED"
                                                    : "OPEN"}
                                            </Badge>
                                        </div>
                                        <h3 className="font-semibold text-lg mb-1">
                                            {ticket.heading}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-2">
                                            {ticket.content}
                                        </p>
                                        <div className="flex items-center gap-4 text-xs text-gray-500">
                                            <span>
                                                Customer: {ticket.email}
                                            </span>
                                            <span>
                                                Created: {ticket.timestamp}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </ContextMenuTrigger>
                        <ContextMenuContent>
                            <ContextMenuItem
                                onClick={() =>
                                    handleCloseTicket(ticket.ticket_id)
                                }
                                disabled={ticket.is_closed}
                            >
                                <X className="w-4 h-4 mr-2" />
                                Close Ticket
                            </ContextMenuItem>
                            <ContextMenuItem
                                onClick={() =>
                                    handleDeleteTicket(ticket.ticket_id)
                                }
                                className="text-red-600"
                            >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Ticket
                            </ContextMenuItem>
                        </ContextMenuContent>
                    </ContextMenu>
                ))}
            </div>

            {tickets.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                        No grievance tickets
                    </p>
                </div>
            )}
        </div>
    );
}
