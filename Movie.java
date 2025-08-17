package Project;

public class Movie {
	///encapsulation
	
	private String movieName;
    private String language;
    
    //constructor
    Movie(String movieName, String language)  {
        this.movieName=movieName;    
        this.language=language;
    }

    //getters
    public String getMovieName() {
        return movieName;
    }

    public String getLanguage() {
        return language;
    }
    
    //setters
    public void setMovieName(String movieName) {
    	
    	//return true if movieName contains characters other than alphabets
        if (!movieName.matches("[a-zA-Z ]+")) {
            System.out.println("Invalid movie name! Movie name should only contain alphabets.");
        }
        this.movieName = movieName;
    }

    public void setLanguage(String language) {
    	if (!language.matches("[a-zA-Z ]+")) {
            System.out.println("Invalid language! language should only contain alphabets.");
        }
        this.language = language;
    }

    //method
    public void displayMovieDetails() {
        System.out.println("Movie Name: " + movieName);
        System.out.println("Language: " + language);
    }

}

