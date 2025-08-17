package Project;

import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

public class MovieTicketBooking {
    private static int totalSeatsBooked = 0;
    private static List<Ticket> bookedTickets = new ArrayList<>();

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean isLoggedIn = false;

        // Admin login
        while (!isLoggedIn) {
            System.out.print("Enter Admin Name: ");
            String adminName = sc.nextLine();
            System.out.print("Enter Admin Password: ");
            String adminPassword = sc.nextLine();

            if (adminName.equals("Bhargavi") && adminPassword.equals("123456")) {
                System.out.println("Admin Login Successful!");
                isLoggedIn = true;
            } else {
                System.err.println("Access Denied! Please try again.");
            }
        }

        System.out.println();
        System.out.println("WELCOME TO MOVIE TICKET BOOKING");

        while (true) {
            System.out.println("\n1. Book a ticket");
            System.out.println("2. View all bookings (Admin Panel)");
            System.out.println("3. Exit");
            int choice = sc.nextInt();
            sc.nextLine();

            switch (choice) {
                case 1:
                    bookTicket(sc);
                    break;
                case 2:
                    viewBookingSummary();
                    break;
                case 3:
                    System.err.println("\n========================================");
                    System.err.println("   🚪 Exiting Movie Ticket Booking App   ");
                    System.err.println("========================================");
                    System.err.println("  Thank you for using our service! 🎬🍿 ");
                    System.err.println("========================================\n");
                    System.exit(0);
                    break;
                default:
                    System.out.println("Invalid choice!");
            }
        }
    }

    private static void bookTicket(Scanner sc) {
        System.out.println("Enter Movie Name:");
        String movieName = sc.nextLine();
        System.out.println("Enter Language:");
        String language = sc.nextLine();

        System.out.println("Choose the type of movie:");
        System.out.println("1. Action");
        System.out.println("2. Comedy");
        System.out.println("3. Suspense Thriller");
        System.out.println("4. Crime Thriller");
        System.out.println("5. Family Entertainer");
        System.out.println("6. Romance");
        System.out.println("7. Horror");
        System.out.println("8. Thriller");
        int choice = sc.nextInt();
        sc.nextLine();
        String type = getMovieType(choice);

        System.out.println("Enter Show Time:");
        String showTime = sc.nextLine();

        System.out.println("Choose the type of ticket:");
        System.out.println("1. Standard");
        System.out.println("2. Premium");
        int ticketChoice = sc.nextInt();
        sc.nextLine();
        String ticketType = getTicketType(ticketChoice);

        System.out.println("Enter Number of Seats:");
        int numSeats = sc.nextInt();
        sc.nextLine();

        totalSeatsBooked += numSeats;
        Ticket ticket = new Ticket(movieName, language, type, showTime, ticketType, numSeats);
        bookedTickets.add(ticket);
        ticket.displayBookingSummary(); // User view
    }

    // Admin Panel - Row & Column Display
    private static void viewBookingSummary() {
        if (bookedTickets.isEmpty()) {
            System.out.println("\nNo tickets have been booked yet!");
            return;
        }

        System.out.println("\n========== ADMIN BOOKING PANEL ==========");
        System.out.println();
        System.out.printf("%-5s %-15s %-12s %-20s %-12s %-12s %-10s %-10s%n",
                "No.", "Movie Name", "Language", "Movie Type", "Show Time",
                "Ticket Type", "Seats", "Total ₹");
        System.out.println("----------------------------------------------------------------------------------------------");

        int count = 1;
        for (Ticket ticket : bookedTickets) {
            System.out.printf("%-5d %-15s %-12s %-20s %-12s %-12s %-10d ₹%-10.2f%n",
                    count++,
                    ticket.getMovieName(),
                    ticket.getLanguage(),
                    ticket.getType(),
                    ticket.getShowTime(),
                    ticket.getTicketType(),
                    ticket.getNumSeats(),
                    ticket.calculateCost());
        }
        System.out.println("----------------------------------------------------------------------------------------------");
        System.out.println("Total seats booked: " + totalSeatsBooked);
    }

    private static String getMovieType(int choice) {
        switch (choice) {
            case 1: return "Action";
            case 2: return "Comedy";
            case 3: return "Suspense Thriller";
            case 4: return "Crime Thriller";
            case 5: return "Family Entertainer";
            case 6: return "Romance";
            case 7: return "Horror";
            case 8: return "Thriller";
            default:
                System.out.println("Invalid choice! Defaulting to Action.");
                return "Action";
        }
    }

    private static String getTicketType(int choice) {
        switch (choice) {
            case 1: return "Standard";
            case 2: return "Premium";
            default:
                System.out.println("Invalid choice! Defaulting to Standard.");
                return "Standard";
        }
    }
}
