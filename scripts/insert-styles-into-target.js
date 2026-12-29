function insertIntoTarget(element, options) {
    options.target.appendChild(element ?? document.head);
}

export default insertIntoTarget;