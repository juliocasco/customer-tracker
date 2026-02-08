
// Customer Records for PlayerSuits Company//  

let customers = [
    {
        name: "Barney Stinson",
        email: "BStinson123@gmail.com",
        purchases: ["Suit Navy Blue", "Suit Black", "Suit Grey"]
    },
    {
        name: "Harvey Specter",
        email: "HSpecter456@gmail.com",
        purchases: ["Suit Navy Blue", "Suit Black", "Suit Grey", "Suit White"]  
    },
    {
        name: "Charlie Harper",
        email: "CHarper789@gmail.com",
        purchases: ["Suit Black Matte", "Suit Green", "Suit Hawaiian Print"]   
    },
    {   
        name: "Joey Tribbiani",
        email: "JTribs123@gmail.com",
        purchases: ["Suit Gold Brown", "Suit Black", "Suit White"]  
       
    }]

    // Step 3 //
    //Added new Customer//
    customers.push({
        name: "Bruce Wayne",
        email: "BWayne123@gmail.com",
        purchases: ["Suit Black", "Suit Navy Blue", "Suit Grey"]   
    })  

    //Removed Customer//

    customers.shift ();

     //Step 4  //

    customers[0].email="BStinson123567@gmail.com";
    customers[0].purchases.push("Suit Red");

    // Step 5 //

   customers.forEach(customer => {
    console.log(`Customer Name: ${customer.name}, Email: ${customer.email}, Total Purchases: ${customer.purchases.length}`)
   });