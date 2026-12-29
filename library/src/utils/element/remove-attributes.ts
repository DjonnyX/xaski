/**
 * removeAttributes
 * @author Evgenii Alexandrovich Grebennikov
 * @email djonnyx@gmail.com
 * @license Copyright (c) 2025 Evgenii Alexandrovich Grebennikov (76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx).
 * Only for personal (Evgenii Alexandrovich Grebennikov 76 1183119 djonnyx@gmail.com tg: http://t.me/djonnyx) use.
 * All rights reserved.
 */
export const removeAttributes = (element: Element) => {
    if (!element) {
        return;
    }

    const attributes = Array.from(element.attributes);

    for (let i = 0, l = attributes.length; i < l; i++) {
        element.removeAttribute(attributes[i].name);
    }
}