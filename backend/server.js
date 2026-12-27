require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Vehicle = require("./models/Vehicles");
const Driver = require("./models/Driver");
const Trip = require("./models/Trip");
const Agency = require("./models/Agency");
const Depot = require("./models/Depot");
const Expense = require("./models/Expense");
const Payment = require("./models/Payment");
const authRoutes = require("./routes/authRoutes");
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Logistics Backend is Running!");
});
app.post("/api/vehicles", async (req, res) => {
  try {
    const { vehicleNumber, capacity } = req.body;

    const vehicle = new Vehicle({
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      capacity: Number(capacity)
    });

    await vehicle.save();

    res.status(201).json({
      message: "Vehicle added successfully!",
      vehicle
    });
  } catch (error) {
    res.status(400).json({
      message: error.code === 11000
        ? "This vehicle number already exists!"
        : error.message
    });
  }
});

app.get("/api/vehicles", async (req, res) => {
  try {
    const vehicles = await Vehicle.find().sort({ createdAt: -1 });

    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.put("/api/vehicles/:id", async (req, res) => {
  try {
    const { vehicleNumber, capacity } = req.body;

    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      {
        vehicleNumber: vehicleNumber.trim().toUpperCase(),
        capacity: Number(capacity)
      },
      { new: true, runValidators: true }
    );

    if (!updatedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found!"
      });
    }

    res.json({
      message: "Vehicle updated successfully!",
      vehicle: updatedVehicle
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});
app.delete("/api/vehicles/:id", async (req, res) => {
  try {
    const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if (!deletedVehicle) {
      return res.status(404).json({
        message: "Vehicle not found!"
      });
    }

    res.json({
      message: "Vehicle deleted successfully!"
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

app.post("/api/drivers", async (req, res) => {
  try {
    const { name, phone, licenseNumber } = req.body;

    const driver = await Driver.create({
      name,
      phone,
      licenseNumber
    });

    res.status(201).json({
      message: "Driver added successfully!",
      driver
    });
  } catch (error) {
    res.status(400).json({
      message: error.code === 11000
        ? "License number already exists!"
        : error.message
    });
  }
});
app.get("/api/drivers", async (req, res) => {
  try {
    const drivers = await Driver.find().sort({ createdAt: -1 });

    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
app.put("/api/drivers/:id", async (req, res) => {
  try {
    const { name, phone, licenseNumber } = req.body;

    const driver = await Driver.findByIdAndUpdate(
      req.params.id,
      { name, phone, licenseNumber },
      { new: true, runValidators: true }
    );

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found!"
      });
    }

    res.json({
      message: "Driver updated successfully!",
      driver
    });
  } catch (error) {
    res.status(400).json({
      message: error.code === 11000
        ? "License number already exists!"
        : error.message
    });
  }
});
app.delete("/api/drivers/:id", async (req, res) => {
  try {
    const driver = await Driver.findByIdAndDelete(req.params.id);

    if (!driver) {
      return res.status(404).json({
        message: "Driver not found"
      });
    }

    res.status(200).json({
      message: "Driver deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
app.post("/api/trips", async (req, res) => {
  try {
    const trip = new Trip(req.body);
    await trip.save();

    res.status(201).json({
      message: "Trip added successfully!",
      trip
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

app.get("/api/trips", async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 });
    res.status(200).json(trips);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

app.put("/api/trips/:id", async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found!"
      });
    }

    res.json({
      message: "Trip updated successfully!",
      trip
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

app.delete("/api/trips/:id", async (req, res) => {
  try {
    const trip = await Trip.findByIdAndDelete(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found!"
      });
    }

    res.json({
      message: "Trip deleted successfully!"
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// ADD AGENCY
app.post("/api/agencies", async (req, res) => {
  try {
    const agency = new Agency(req.body);
    await agency.save();
    res.status(201).json(agency);
  } catch (error) {
    res.status(400).json({
      message: "Unable to add agency",
      error: error.message
    });
  }
});

// GET ALL AGENCIES
app.get("/api/agencies", async (req, res) => {
  try {
    const agencies = await Agency.find().sort({ createdAt: -1 });
    res.json(agencies);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch agencies" });
  }
});

// UPDATE AGENCY
app.put("/api/agencies/:id", async (req, res) => {
  try {
    const agency = await Agency.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!agency) {
      return res.status(404).json({ message: "Agency not found" });
    }

    res.json(agency);
  } catch (error) {
    res.status(400).json({ message: "Unable to update agency" });
  }
});

// DELETE AGENCY
app.delete("/api/agencies/:id", async (req, res) => {
  try {
    const agency = await Agency.findByIdAndDelete(req.params.id);

    if (!agency) {
      return res.status(404).json({ message: "Agency not found" });
    }

    res.json({ message: "Agency deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete agency" });
  }
});

// ADD DEPOT
app.post("/api/depots", async (req, res) => {
  try {
    const depot = new Depot(req.body);
    await depot.save();
    res.status(201).json(depot);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET ALL DEPOTS
app.get("/api/depots", async (req, res) => {
  try {
    const depots = await Depot.find().sort({ createdAt: -1 });
    res.json(depots);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch depots" });
  }
});

// UPDATE DEPOT
app.put("/api/depots/:id", async (req, res) => {
  try {
    const depot = await Depot.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!depot) {
      return res.status(404).json({ message: "Depot not found" });
    }

    res.json(depot);
  } catch (error) {
    res.status(400).json({ message: "Unable to update depot" });
  }
});

// DELETE DEPOT
app.delete("/api/depots/:id", async (req, res) => {
  try {
    const depot = await Depot.findByIdAndDelete(req.params.id);

    if (!depot) {
      return res.status(404).json({ message: "Depot not found" });
    }

    res.json({ message: "Depot deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unable to delete depot" });
  }
});


app.post("/api/expenses", async (req, res) => {
  try {
    const expense = await Expense.create(req.body);
    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.get("/api/expenses", async (req, res) => {
  try {
    const expenses = await Expense.find()
      .populate("tripId")
      .sort({ createdAt: -1 });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// UPDATE EXPENSE
app.put("/api/expenses/:id", async (req, res) => {
  try {
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found!"
      });
    }

    res.json({
      message: "Expense updated successfully!",
      expense
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE EXPENSE
app.delete("/api/expenses/:id", async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(
      req.params.id
    );

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found!"
      });
    }

    res.json({
      message: "Expense deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD PAYMENT
app.post("/api/payments", async (req, res) => {
  try {
    const payment = await Payment.create(req.body);

    res.status(201).json({
      message: "Payment added successfully!",
      payment
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// GET ALL PAYMENTS
app.get("/api/payments", async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate("tripId")
      .sort({ createdAt: -1 });

    res.status(200).json(payments);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
// UPDATE PAYMENT
app.put("/api/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found!"
      });
    }

    res.json({
      message: "Payment updated successfully!",
      payment
    });
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});

// DELETE PAYMENT
app.delete("/api/payments/:id", async (req, res) => {
  try {
    const payment = await Payment.findByIdAndDelete(req.params.id);

    if (!payment) {
      return res.status(404).json({
        message: "Payment not found!"
      });
    }

    res.json({
      message: "Payment deleted successfully!"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });