import { Environment, Network, RecordSource, Store } from 'relay-runtime';

const HTTP_ENDPOINT = process.env.REACT_APP_GRAPHQL_URL || 'http://localhost:5001/graphql';

const fetchGraphQL = async (params, variables) => {
  const response = await fetch(HTTP_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: params.text,
      variables,
    }),
  });

  return response.json();
};

const network = Network.create(fetchGraphQL);
const store = new Store(new RecordSource());

export default new Environment({
  network,
  store,
});
