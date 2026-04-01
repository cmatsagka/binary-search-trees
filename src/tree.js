import { node } from './node.js';

export function tree(arr) {
	let newArr = arr.filter((item, index) => arr.indexOf(item) === index);
	newArr = newArr.sort((a, b) => a - b);
	let start = 0;
	let end = newArr.length - 1;
	let root = buildTree(newArr, start, end);

	const includes = (value) => {
		let current = root;
		while (current !== null) {
			if (value === current.value) return true;

			if (value < current.value) {
				current = current.left;
			} else {
				current = current.right;
			}
		}
		return false;
	};

	const insert = (value) => {
		if (includes(value)) return;

		if (root === null) {
			root = node(value);
			return;
		}

		let current = root;

		while (true) {
			if (value < current.value) {
				if (current.left === null) {
					current.left = node(value);
					break;
				}
				current = current.left;
			} else {
				if (current.right === null) {
					current.right = node(value);
					break;
				}
				current = current.right;
			}
		}
	};

	return { root, includes, insert, show: () => prettyPrint(root) };
}

const buildTree = (arr, start, end) => {
	if (start > end) return null;

	let mid = Math.floor((start + end) / 2);

	const newNode = node(arr[mid]);
	newNode.left = buildTree(arr, start, mid - 1);
	newNode.right = buildTree(arr, mid + 1, end);

	return newNode;
};

const prettyPrint = (node, prefix = '', isLeft = true) => {
	if (node === null || node === undefined) {
		return;
	}

	prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
	console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
	prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};
