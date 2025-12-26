function set<K, V>(
	map: ReadonlyMap<K, V>,
	key: K,
	value: V,
): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	newMap.set(key, value);
	return newMap;
}

function Delete<K, V>(map: ReadonlyMap<K, V>, key: K): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	newMap.delete(key);
	return newMap;
}

function update<K, V>(
	map: ReadonlyMap<K, V>,
	key: K,
	fn: (value?: V) => V,
): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	newMap.set(key, fn(newMap.get(key)));
	return newMap;
}

function map<K, V>(
	map: ReadonlyMap<K, V>,
	fn: (value: V, key: K) => V,
): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	for (const [key, value] of newMap) {
		newMap.set(key, fn(value, key));
	}
	return newMap;
}

function filter<K, V>(
	map: ReadonlyMap<K, V>,
	fn: (value: V, key: K) => boolean,
): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	for (const [key, value] of newMap) {
		if (!fn(value, key)) {
			newMap.delete(key);
		}
	}
	return newMap;
}

function filterMap<K, V>(
	map: ReadonlyMap<K, V>,
	fn: (value: V, key: K) => V | undefined,
): ReadonlyMap<K, V> {
	const newMap = table.clone(map);
	for (const [key, value] of newMap) {
		const result = fn(value, key);
		if (result === undefined) {
			newMap.delete(key);
		} else {
			newMap.set(key, result);
		}
	}
	return newMap;
}

export { set, Delete as delete, update, map, filter, filterMap };
