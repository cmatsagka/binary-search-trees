import { node } from './node.js';

export function tree(arr) {
	let root = buildTree();
}

const buildTree = (arr) => {
	let newArr = arr.filter((item, index) => arr.indexOf(item) === index);
	newArr = newArr.sort();

	let root = Math.floor(newArr.length + 1) / 2;

	return root;
};
