function add<K>(set: ReadonlySet<K>, key: K): ReadonlySet<K> {
	const newSet = table.clone(set);
	newSet.add(key);
	return newSet;
}

function Delete<K>(set: ReadonlySet<K>, key: K): ReadonlySet<K> {
	const newSet = table.clone(set);
	newSet.delete(key);
	return newSet;
}

function filter<K>(
	set: ReadonlySet<K>,
	fn: (value: K) => boolean,
): ReadonlySet<K> {
	const newSet = table.clone(set);
	for (const value of newSet) {
		if (!fn(value)) {
			newSet.delete(value);
		}
	}
	return newSet;
}

export { add, Delete as delete, filter };
