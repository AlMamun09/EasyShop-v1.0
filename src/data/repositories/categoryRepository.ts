import { db } from '@/data/db'
import type { Category } from '@/domain/types'

type CreateCategoryInput = Omit<Category, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>
type UpdateCategoryInput = Partial<Omit<Category, 'id' | 'created_at' | 'updated_at' | 'is_deleted'>>

export const categoryRepository = {
  async getAll(): Promise<Category[]> {
    return db.categories.filter((c) => !c.is_deleted).toArray()
  },

  async getById(id: number): Promise<Category | undefined> {
    return db.categories.get(id)
  },

  async getChildren(parentId: number): Promise<Category[]> {
    return db.categories
      .where('parent_id')
      .equals(parentId)
      .filter((c) => !c.is_deleted)
      .toArray()
  },

  async create(input: CreateCategoryInput): Promise<number> {
    return db.categories.add(input as unknown as Category)
  },

  async update(id: number, changes: UpdateCategoryInput): Promise<number> {
    return db.categories.update(id, changes)
  },

  async softDelete(id: number): Promise<void> {
    await db.transaction('rw', db.categories, async () => {
      const children = await db.categories
        .where('parent_id')
        .equals(id)
        .toArray()

      for (const child of children) {
        await db.categories.update(child.id!, { parent_id: undefined })
      }

      await db.categories.update(id, { is_deleted: true })
    })
  },
}
