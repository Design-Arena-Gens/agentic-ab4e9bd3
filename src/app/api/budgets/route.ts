import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { Transaction, Budget } from '@/lib/types';

const dataFilePath = path.join(process.cwd(), 'src/data/db.json');

interface DBData {
  transactions: Transaction[];
  budgets: Budget[];
}

async function readData(): Promise<DBData> {
  try {
    const fileContent = await fs.readFile(dataFilePath, 'utf-8');
    return JSON.parse(fileContent) as DBData;
  } catch (error: unknown) {
    if (typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT') {
      return { transactions: [], budgets: [] };
    }
    throw error;
  }
}

async function writeData(data: DBData): Promise<void> {
  await fs.writeFile(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

export async function GET() {
  const data = await readData();
  return NextResponse.json(data.budgets);
}

export async function POST(request: Request) {
  const newData: Omit<Budget, 'id'> = await request.json();
  const data = await readData();
  const newBudget: Budget = {
    id: Date.now().toString(),
    ...newData,
  };
  data.budgets.push(newBudget);
  await writeData(data);
  return NextResponse.json(newBudget, { status: 201 });
}
