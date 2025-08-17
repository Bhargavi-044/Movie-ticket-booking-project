package Project;

public class MovieType extends Movie{ // Inheritance
	//encapsulation
	private String type;
	
	//constructor

    MovieType(String movieName, String language, String type)  {
    	//construtor overriding
        super(movieName, language);
        this.type = type;
    }

    //getter
    public String getType() {
        return type;
    }

    //setter
    public void setType(String type) {
        this.type = type;
    }
   
    //method overriding
    public void displayMovieDetails() {
        super.displayMovieDetails();
        System.out.println("Movie Type: " + type);
    }


	}



