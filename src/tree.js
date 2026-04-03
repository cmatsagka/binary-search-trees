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

	const deleteItem = (value) => {
		if (!includes(value)) return;

		const dummy = node(null);
		dummy.left = root;
		let current = dummy;

		while (current !== null) {
			if (current.value === null || value < current.value) {
				if (current.left !== null && current.left.value === value) {
					const target = current.left;
					if (target.left === null && target.right === null) {
						current.left = null;
					} else if (target.left === null) {
						current.left = target.right;
					} else if (target.right === null) {
						current.left = target.left;
					} else {
						let successorParent = target;
						let successor = target.right;

						while (successor.left !== null) {
							successorParent = successor;
							successor = successor.left;
						}

						target.value = successor.value;

						if (successorParent.left === successor) {
							successorParent.left = successor.right;
						} else {
							successorParent.right = successor.right;
						}
					}
					root = dummy.left;
					return;
				}
				current = current.left;
			} else {
				if (current.right !== null && current.right.value === value) {
					const target = current.right;

					if (target.left === null && target.right === null) {
						current.right = null;
					} else if (target.left === null) {
						current.right = target.right;
					} else if (target.right === null) {
						current.right = target.left;
					} else {
						let successorParent = target;
						let successor = target.right;

						while (successor.left !== null) {
							successorParent = successor;
							successor = successor.left;
						}

						target.value = successor.value;

						if (successorParent.left === successor) {
							successorParent.left = successor.right;
						} else {
							successorParent.right = successor.right;
						}
					}
					root = dummy.left;
					return;
				}
				current = current.right;
			}
		}
	};

	const levelOrderForEach = (callback) => {
		if (!callback) throw new Error('A callback function is required');
		if (root === null) return;

		let queue = [root];

		while (queue.length > 0) {
			let currentNode = queue.shift();

			callback(currentNode.value);

			if (currentNode.left !== null) {
				queue.push(currentNode.left);
			}
			if (currentNode.right !== null) {
				queue.push(currentNode.right);
			}
		}
	};

	const inOrderForEach = (callback, node = root) => {
		if (!callback) throw new Error('A callback function is required');
		if (node === null) return;

		inOrderForEach(callback, node.left);
		callback(node.value);
		inOrderForEach(callback, node.right);
	};

	const preOrderForEach = (callback, node = root) => {
		if (!callback) throw new Error('A callback function is required');
		if (node === null) return;

		callback(node.value);
		preOrderForEach(callback, node.left);
		preOrderForEach(callback, node.right);
	};

	const postOrderForEach = (callback, node = root) => {
		if (!callback) throw new Error('A callback function is required');
		if (node === null) return;

		postOrderForEach(callback, node.left);
		postOrderForEach(callback, node.right);
		callback(node.value);
	};

	const height = (value) => {
		if (!includes(value)) return undefined;
		if (root === null) return;

		let current = root;
		let target = null;

		while (current !== null) {
			if (current.value === value) {
				target = current;
				break;
			}
			if (current.value < value) {
				current = current.right;
			}
			if (current.value > value) {
				current = current.left;
			}
		}

		return getNodeHeight(target);
	};

	const getNodeHeight = (node) => {
		if (node === null) return -1;

		const leftHeight = getNodeHeight(node.left);
		const rightHeight = getNodeHeight(node.right);
		return Math.max(leftHeight, rightHeight) + 1;
	};

	const depth = (value) => {
		if (!includes(value)) return undefined;
		if (root === null) return;

		let current = root;
		let count = 0;

		while (current !== null) {
			if (current.value === value) {
				return count;
			}
			if (current.value < value) {
				current = current.right;
			}
			if (current.value > value) {
				current = current.left;
			}
			count++;
		}

		return count;
	};

	const isBalanced = (node = root) => {
		if (node === null) return true;

		const leftHeight = getNodeHeight(node.left);
		const rightHeight = getNodeHeight(node.right);

		if (Math.abs(leftHeight - rightHeight) > 1) {
			return false;
		}

		return isBalanced(node.left) && isBalanced(node.right);
	};

	const rebalance = () => {
		const nodes = [];
		inOrderForEach((value) => nodes.push(value));

		root = buildTree(nodes, 0, nodes.length - 1);
	};

	return {
		root,
		includes,
		insert,
		deleteItem,
		levelOrderForEach,
		inOrderForEach,
		preOrderForEach,
		postOrderForEach,
		height,
		depth,
		isBalanced,
		rebalance,
		show: () => prettyPrint(root),
	};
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
