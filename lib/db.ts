// 数据库工具函数 - 使用 Prisma
import { prisma } from './prisma';

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * 从数据库获取用户列表
 */
export async function getUsers(): Promise<User[]> {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return users;
  } catch (error) {
    console.error('获取用户列表失败:', error);
    // 如果数据库未连接，返回空数组（开发时不会报错）
    return [];
  }
}

/**
 * 根据 ID 获取单个用户
 */
export async function getUserById(id: number): Promise<User | null> {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
    });
    return user;
  } catch (error) {
    console.error('获取用户失败:', error);
    return null;
  }
}

/**
 * 创建用户
 */
export async function createUser(data: { name: string; email: string }): Promise<User> {
  try {
    const user = await prisma.user.create({
      data,
    });
    return user;
  } catch (error) {
    console.error('创建用户失败:', error);
    throw new Error('创建用户失败');
  }
}

/**
 * 更新用户
 */
export async function updateUser(
  id: number,
  data: { name?: string; email?: string }
): Promise<User> {
  try {
    const user = await prisma.user.update({
      where: { id },
      data,
    });
    return user;
  } catch (error) {
    console.error('更新用户失败:', error);
    throw new Error('更新用户失败');
  }
}

/**
 * 删除用户
 */
export async function deleteUser(id: number): Promise<void> {
  try {
    await prisma.user.delete({
      where: { id },
    });
  } catch (error) {
    console.error('删除用户失败:', error);
    throw new Error('删除用户失败');
  }
}

/**
 * 搜索用户（根据姓名或邮箱）
 */
export async function searchUsers(searchTerm: string): Promise<User[]> {
  try {
    if (!searchTerm || searchTerm.trim() === '') {
      return await getUsers();
    }

    const users = await prisma.user.findMany({
      where: {
        OR: [
          {
            name: {
              contains: searchTerm,
              mode: 'insensitive',
            },
          },
          {
            email: {
              contains: searchTerm,
              mode: 'insensitive',
            },
          },
        ],
      },
      orderBy: { createdAt: 'desc' },
    });
    return users;
  } catch (error) {
    console.error('搜索用户失败:', error);
    return [];
  }
}
