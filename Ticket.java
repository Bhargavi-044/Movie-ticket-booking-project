package Project;

public class Ticket extends ShowTime {
    private String ticketType;
    private int numSeats;

    Ticket(String movieName, String language, String type, String showTime, String ticketType, int numSeats) {
        super(movieName, language, type, showTime);
        this.ticketType = ticketType;
        this.numSeats = numSeats;
    }

    public String getTicketType() {
        return ticketType;
    }

    public int getNumSeats() {
        return numSeats;
    }

    public void setNumSeats(String ticketType, int numSeats) {
        this.ticketType = ticketType;
        this.numSeats = numSeats;
    }

    public double calculateCost() {
        double costPerSeat = 0;
        switch (ticketType) {
            case "Standard":
                costPerSeat = 100;
                break;
            case "Premium":
                costPerSeat = 200;
                break;
        }
        return costPerSeat * numSeats;
    }

    // USER Booking View
    public void displayBookingSummary() {
        System.out.println("\n========================================");
        System.out.println("           🎬 BOOKING SUMMARY 🎬         ");
        System.out.println("========================================");
        super.displayMovieDetails();
        System.out.println("----------------------------------------");
        System.out.printf("%-20s: %s%n", "Ticket Type", ticketType);
        System.out.printf("%-20s: %d%n", "Number of Seats", numSeats);
        System.out.printf("%-20s: ₹%.2f%n", "Total Cost", calculateCost());
        System.out.println("========================================");
        System.out.println("   ✅ Enjoy your movie experience! 🍿   ");
        System.out.println("========================================");
    }
}
