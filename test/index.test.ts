import { merge } from '../src/index';

describe('merge function', () => {
    test('ควร Merge ทั้ง 3 Arrays และเรียงจากน้อยไปมากได้อย่างถูกต้อง', () => {
        const collection_1 = [1, 4, 7];
        const collection_2 = [8, 5, 2]; // มากไปน้อย
        const collection_3 = [3, 6, 9];

        const result = merge(collection_1, collection_2, collection_3);
        
        expect(result).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    });

    test('ทำงานได้ถูกต้องกรณีบาง Array เป็น Array ว่าง', () => {
        const collection_1: number[] = [];
        const collection_2 = [10, 5, 0];
        const collection_3 = [1, 2, 3];

        const result = merge(collection_1, collection_2, collection_3);

        expect(result).toEqual([0, 1, 2, 3, 5, 10]);
    });
});