import express from "express";
import countryRoutes from "./routes/country.route.js";
const app = express();
app.use(express.json());

app.use("/api/country", countryRoutes);

export default app;
