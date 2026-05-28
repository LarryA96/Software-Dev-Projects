package planeTicketSystem;
import java.util.Scanner;
import java.util.HashMap;

public class Plane {
	
	//Registration Method Defined to Return HashMap
	public static HashMap<String, String> Register(String fullName, HashMap<String, String> plane) {
		
		//Fill the first empty seat with the name trying to register
		for (int i = 1; i < 81; i++) {
			if (plane.get(String.valueOf(i)) == null) {
				plane.put(String.valueOf(i), fullName);
				break;
			} else {
				continue;
			}
		}
		
		//Return modified HashMap with new seat reservation added
		return plane;
	}
	
	//Method to check available seats
	public static String Availability(HashMap<String, String> plane) {
		
		//Check how many seats are filled
		int seats = 80 - plane.size();
		
		//Return strings based on how many seats remain
		if (seats > 0) {
			return seats + " seats Available.";
		} else {
			return "All Seats Full.";
		}
	}
	
	//Driver Code
	public static void main(String[] args) {
		
		//Plane representation with 80 seats
		HashMap<String, String> plane = new HashMap<String, String>(80); 
		
		//Create scanner and loop break variable
		Scanner input = new Scanner(System.in);
		boolean end = false;
		
		//Main system loop
		do {
			//User Prompt and conversion to upper case for comparison
			System.out.println("What would you like to do? [0] Register [1] Check Availability [2] Exit");
			int method = input.nextInt();
			switch (method) {
			
			//Register Name to Seat on Plane
			case 0: 
				System.out.print("Name please: ");
				String name = input.next();
				Register(name, plane);
				System.out.println("Registration successful. Thank you for booking " + name + "!\n");
				break;
				
			//Check How Many Seats Are Full
			case 1:
				System.out.println(Availability(plane));
				break;
				
			//Exit Program
			default: 
				end = true;
			}
		} while (end == false);
		
		//Final System Status
		System.out.println("Reserved seats " + plane.toString() + "\n");
		System.out.println(plane.size() + " seats full.");
		System.out.println(Availability(plane));
	}

}
