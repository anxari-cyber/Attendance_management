import { query } from './db';
export const batches = [
  { id: 'batch-foundations', name: 'Foundations · Morning' },
  { id: 'batch-analytics', name: 'Data Analytics · Evening' },
];
const names = [
  ['Aarav Sharma','Diya Patel','Ishaan Mehta','Anaya Shah','Reyansh Kumar','Saanvi Gupta','Vivaan Rao','Aadhya Nair','Advik Joshi','Myra Singh'],
  ['Arjun Verma','Kiara Desai','Kabir Iyer','Sara Khan','Vihaan Das','Ira Reddy','Rohan Malhotra','Tara Bose','Neil Kapoor','Mira Kulkarni'],
];
export async function ensureSeed() {
  for (let b = 0; b < batches.length; b++) {
    const found = await query<{count:string}>('SELECT count(*) FROM attendance_sessions WHERE batch_id=$1', [batches[b].id]);
    if (Number(found.rows[0].count) > 0) continue;
    for (let day = 0; day < 10; day++) {
      const d = new Date(); d.setDate(d.getDate() - (day + 1));
      const date = d.toISOString().slice(0,10);
      const id = `${batches[b].id}-${date}`;
      const students = names[b].map((name,i) => ({id:`s${b+1}-${i+1}`,name}));
      const inserted = await query('INSERT INTO attendance_sessions(id,batch_id,batch_name,date,students) VALUES($1,$2,$3,$4,$5::jsonb) ON CONFLICT(batch_id,date) DO NOTHING RETURNING id', [id,batches[b].id,batches[b].name,date,JSON.stringify(students)]);
      if (!inserted.rowCount) continue;
      for (let i=0;i<students.length;i++) {
        const status = (i+day+b)%11===0 ? 'LATE' : (i+day)%13===0 ? 'ABSENT' : 'PRESENT';
        await query('INSERT INTO attendance_records(id,session_id,student_id,student_name,status) VALUES($1,$2,$3,$4,$5)', [`${id}-${students[i].id}`,id,students[i].id,students[i].name,status]);
      }
    }
  }
}
