// TODO: inject db when ready (pg/Prisma/Drizzle)
export async function list(/* filters */) {
  return [];
}

export async function create(/* data */) {
  return { id: 1 };
}

export async function get(/* id */) {
  return null;
}

export async function update(/* id, data */) {
  return { id: 1 };
}

export async function remove(/* id */) {
  return true;
}
