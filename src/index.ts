import { log } from "./utils/logger.js";    
import { testApolloConnection } from "./services/apollo.service.js";

const Run = async () => {
    const domain = process.argv[2];

    if (!domain) {
    console.log("Usage:");
    console.log("node src/index.js stripe.com");
    process.exit(1);
  }

   log(`Starting pipeline for ${domain}`);

   await testApolloConnection();

}

Run()