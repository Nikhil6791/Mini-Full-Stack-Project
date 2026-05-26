import mongoose from "mongoose";

const countrySchema = new mongoose.Schema({
  countryName: {
    type: String,
    required: true,
  },

  states: {
    type: [String],
    required: false,
  },
});

const countryModel = mongoose.model("country", countrySchema);
export default countryModel;
