import { Client } from '@elastic/elasticsearch';

const client = new Client({
    node: process.env.NEXT_PUBLIC_ELASTICSEARCH_NODE,
    auth: {
      username: process.env.NEXT_PUBLIC_ELASTICSEARCH_USERNAME,
      password: process.env.NEXT_PUBLIC_ELASTICSEARCH_PASSWORD,
    },
  });
  

export default client;
