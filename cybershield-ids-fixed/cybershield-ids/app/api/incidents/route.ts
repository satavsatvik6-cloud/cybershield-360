import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
export async function GET(){try{return NextResponse.json(await prisma.incident.findMany({orderBy:{updatedAt:'desc'},take:100,include:{alert:true,assignedTo:{select:{id:true,name:true,email:true}}}}))}catch{return NextResponse.json([])}}
