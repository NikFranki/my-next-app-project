/* eslint-disable @typescript-eslint/no-explicit-any */
// Server Actions - 用户 CRUD 操作
'use server';

import { 
  getUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser,
  searchUsers 
} from "@/lib/db";
import { revalidatePath } from 'next/cache';

export async function fetchUsers() {
  try {
    const users = await getUsers();
    return { success: true, data: users };
  } catch (error) {
    return { success: false, error: "获取用户列表失败" };
  }
}

export async function searchUsersAction(searchTerm: string) {
  try {
    const users = await searchUsers(searchTerm);
    return { success: true, data: users };
  } catch (error) {
    return { success: false, error: "搜索用户失败" };
  }
}

export async function getUserByIdAction(id: number) {
  try {
    const user = await getUserById(id);
    if (!user) {
      return { success: false, error: "用户不存在" };
    }
    return { success: true, data: user };
  } catch (error) {
    return { success: false, error: "获取用户失败" };
  }
}

export async function createUserAction(data: { name: string; email: string }) {
  try {
    // 验证数据
    if (!data.name || !data.email) {
      return { success: false, error: "姓名和邮箱不能为空" };
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return { success: false, error: "邮箱格式不正确" };
    }

    const user = await createUser(data);
    revalidatePath('/dashboard');
    return { success: true, data: user, message: '用户创建成功' };
  } catch (error: any) {
    // 处理唯一约束错误
    if (error.code === 'P2002') {
      return { success: false, error: "邮箱已存在" };
    }
    return { success: false, error: error.message || "创建用户失败" };
  }
}

export async function updateUserAction(id: number, data: { name?: string; email?: string }) {
  try {
    // 验证数据
    if (data.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        return { success: false, error: "邮箱格式不正确" };
      }
    }

    const user = await updateUser(id, data);
    revalidatePath('/dashboard');
    return { success: true, data: user, message: '用户更新成功' };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { success: false, error: "邮箱已存在" };
    }
    if (error.code === 'P2025') {
      return { success: false, error: "用户不存在" };
    }
    return { success: false, error: error.message || "更新用户失败" };
  }
}

export async function deleteUserAction(id: number) {
  try {
    await deleteUser(id);
    revalidatePath('/dashboard');
    return { success: true, message: '用户删除成功' };
  } catch (error: any) {
    if (error.code === 'P2025') {
      return { success: false, error: "用户不存在" };
    }
    return { success: false, error: error.message || "删除用户失败" };
  }
}
