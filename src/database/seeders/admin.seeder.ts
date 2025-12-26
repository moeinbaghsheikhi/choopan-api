import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../app.module';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../../modules/users/entities/user.entity';

async function seedAdmin() {
  const app = await NestFactory.create(AppModule);
  const dataSource = app.get(DataSource);

  const userRepository = dataSource.getRepository(User);

  try {
    // چک کردن وجود ادمین
    const existingAdmin = await userRepository.findOne({
      where: { role: UserRole.ADMIN },
    });

    if (existingAdmin) {
      console.log('✅ کاربر ادمین از قبل وجود دارد');
      await app.close();
      return;
    }

    // چک کردن وجود کاربر با این شماره موبایل
    const existingUser = await userRepository.findOne({
      where: { phone: '09135882813' },
    });

    if (existingUser) {
      console.log('⚠️  کاربری با این شماره موبایل از قبل وجود دارد');
      await app.close();
      return;
    }

    // ساخت کاربر ادمین
    const hashedPassword = await bcrypt.hash('123456', 10);

    const adminUser = userRepository.create({
      phone: '09135882813',
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
      phoneVerified: true,
      emailVerified: false,
      firstName: 'مدیر',
      lastName: 'سیستم',
    });

    await userRepository.save(adminUser);

    console.log('✅ کاربر ادمین با موفقیت ایجاد شد');
    console.log('📱 شماره موبایل: 09135882813');
    console.log('🔑 رمز عبور: 123456');
  } catch (error) {
    console.error('❌ خطا در ایجاد کاربر ادمین:', error instanceof Error ? error.message : error);
    throw error;
  } finally {
    await app.close();
  }
}

// اجرای seeder
seedAdmin()
  .then(() => {
    console.log('✨ Seeder با موفقیت اجرا شد');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ خطا در اجرای seeder:', error);
    process.exit(1);
  });

