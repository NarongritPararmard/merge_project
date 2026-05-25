export function merge(
    collection_1: number[], 
    collection_2: number[], 
    collection_3: number[]
): number[] {
    const result: number[] = [];
    
    // ตั้งตัวชี้ตำแหน่ง (Pointers)
    let p1 = 0;                        // ชี้ตัวแรกของ collection_1 (น้อยสุด)
    let p2 = collection_2.length - 1;  // ชี้ตัวท้ายสุดของ collection_2 (น้อยสุด)
    let p3 = 0;                        // ชี้ตัวแรกของ collection_3 (น้อยสุด)

    // วนลูปหาตัวที่น้อยที่สุดจากทั้ง 3 ตัวชี้ มาใส่ใน result
    while (p1 < collection_1.length || p2 >= 0 || p3 < collection_3.length) {
        let val1 = p1 < collection_1.length ? collection_1[p1] : Infinity;
        let val2 = p2 >= 0 ? collection_2[p2] : Infinity;
        let val3 = p3 < collection_3.length ? collection_3[p3] : Infinity;

        // หาค่าที่น้อยที่สุดในรอบนี้
        if (val1 <= val2 && val1 <= val3) {
            result.push(val1);
            p1++;
        } else if (val2 <= val1 && val2 <= val3) {
            result.push(val2);
            p2--; // ถอยหลังเพราะ collection_2 เรียงจากมากไปน้อย
        } else {
            result.push(val3);
            p3++;
        }
    }

    return result;
}