const axios = require("axios");
import { KEYS } from "../config/env.js"

export async function testApolloConnection() {
  try {
    const response = await axios.post(
      "https://api.apollo.io/api/v1/accounts/search",
      {
        page: 1,
        per_page: 1
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-Api-Key": KEYS.APOLLO_API_KEY
        }
      }
    );

    console.log("Apollo Connected Successfully");
    console.log(response.data);
  } catch (error) {
    console.error(
      "Apollo Error:",
      error.response?.data || error.message
    );
  }
}

module.exports = {
  testApolloConnection
};