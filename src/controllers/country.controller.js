import countryModel from "../models/country.model.js";

async function addStatesByCountryName(req, res) {
  const { countryName, states } = req.body;
  //   console.log(countryName);

  const result = await countryModel.create({
    countryName,
    states,
  });

  return res.status(200).json({
    message: "States added successfully",
    country: result.country,
    states: result.states,
  });
}

async function getStatesByCountryName(req, res) {
  const countryName = req.params.countryName;
  //   console.log(countryName);

  const result = await countryModel.find({ countryName });
  console.log(result);

  return res.status(200).json({
    message: "States fetched successfully",
    result: result,
  });
}

export default { addStatesByCountryName, getStatesByCountryName };
