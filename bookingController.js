const dynamodb = require("../config/db");

exports.homePage = (req, res) => {
    res.render("home");
};

exports.bookBus = async (req, res) => {
    try {
        const { name, busNumber, seatNumber } = req.body;

        const params = {
            TableName: "BusBookings",
            Item: {
                bookingId: Date.now().toString(),
                name,
                busNumber,
                seatNumber
            }
        };

        await dynamodb.put(params).promise();

        res.send("Bus Booking Successful");
    } catch (error) {
        console.log(error);
        res.send("Booking Failed");
    }
};