package Project;

public class ShowTime extends MovieType { //Inheritance
	
	//encapsulation
	 private String showTime;

	 //constructor
	     ShowTime(String movieName, String language, String type, String showTime)  {
	    	 //constructor overriding
	        super(movieName, language, type);
	        this.showTime = showTime;
	    }

	     //getters
	    public String getShowTime() {
	        return showTime;
	    }

	    //setters
	    public void setShowTime(String showTime) {
	        this.showTime = showTime;
	    }

	    //method overriding
	    public void displayMovieDetails() {
	        super.displayMovieDetails();
	        System.out.println("Show Time: " + showTime);
	    }

}



