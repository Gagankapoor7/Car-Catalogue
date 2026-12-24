const { app } = require('@azure/functions');
const { CosmosClient } = require('@azure/cosmos');

const DOC_ID = 'visits';
let container;

function getContainer() {
  if (!container) {
    const client = new CosmosClient(process.env.COSMOS_CONNECTION_STRING);
    container = client.database('carsdb').container('counter');
  }
  return container;
}

async function readCount() {
  try {
    const { resource } = await getContainer().item(DOC_ID, DOC_ID).read();
    return resource ? resource.count : 0;
  } catch (err) {
    if (err.code === 404) return 0;
    throw err;
  }
}

async function incrementCount() {
  const operations = [{ op: 'incr', path: '/count', value: 1 }];
  try {
    const { resource } = await getContainer().item(DOC_ID, DOC_ID).patch(operations);
    return resource.count;
  } catch (err) {
    if (err.code !== 404) throw err;
    // First ever visit: create the counter document, then increment it
    try {
      await getContainer().items.create({ id: DOC_ID, count: 0 });
    } catch (e) {
      if (e.code !== 409) throw e; // 409 = someone else just created it, fine
    }
    const { resource } = await getContainer().item(DOC_ID, DOC_ID).patch(operations);
    return resource.count;
  }
}

app.http('visits', {
  methods: ['GET', 'POST'],
  authLevel: 'anonymous',
  handler: async (request, context) => {
    try {
      const count = request.method === 'POST' ? await incrementCount() : await readCount();
      return { jsonBody: { count } };
    } catch (err) {
      context.error(err);
      return { status: 500, jsonBody: { error: 'Counter unavailable' } };
    }
  }
});