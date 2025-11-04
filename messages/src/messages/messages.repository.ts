import { readFile, writeFile } from 'fs/promises';
import type { Message } from './Messages.types';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MessagesRepository {
  async findOne(id: string): Promise<Message> {
    const contents = await readFile('messages.json', 'utf-8');
    const messages = JSON.parse(contents) as Message[];

    return messages[id] as Message;
  }

  async findAll(): Promise<Message[]> {
    const contents = await readFile('messages.json', 'utf-8');
    const messages = JSON.parse(contents) as Message[];

    return messages;
  }

  async create(content: string): Promise<void> {
    const contents = await readFile('messages.json', 'utf-8');
    const messages = JSON.parse(contents) as Message[];

    const id = Math.floor(Math.random() * 999);

    messages[String(id)] = { id, content };

    await writeFile('messages.json', JSON.stringify(messages));
  }
}
