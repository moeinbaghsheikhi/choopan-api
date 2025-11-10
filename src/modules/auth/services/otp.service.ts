import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan } from 'typeorm';
import { OTP, OTPType } from '../../users/entities/otp.entity';

@Injectable()
export class OTPService {
  constructor(
    @InjectRepository(OTP)
    private readonly otpRepository: Repository<OTP>,
  ) {}

  /**
   * تولید کد OTP تصادفی
   */
  generateOTP(length: number = 6): string {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
      otp += digits[Math.floor(Math.random() * digits.length)];
    }
    return otp;
  }

  /**
   * تشخیص نوع identifier (email یا phone)
   */
  detectOTPType(identifier: string): OTPType {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(identifier) ? OTPType.EMAIL : OTPType.PHONE;
  }

  /**
   * ایجاد و ذخیره OTP
   */
  async createOTP(identifier: string): Promise<string> {
    const type = this.detectOTPType(identifier);
    const code = this.generateOTP(6);
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 5); // 5 دقیقه اعتبار

    // حذف OTP های قبلی استفاده نشده
    await this.otpRepository.delete({
      identifier,
      isUsed: false,
    });

    const otp = this.otpRepository.create({
      identifier,
      code,
      type,
      expiresAt,
      isUsed: false,
    });

    await this.otpRepository.save(otp);

    // TODO: ارسال OTP از طریق email یا SMS
    // در اینجا فقط کد را برمی‌گردانیم (در production باید از طریق email/SMS ارسال شود)
    console.log(`OTP Code for ${identifier}: ${code}`);

    return code;
  }

  /**
   * تایید OTP
   */
  async verifyOTP(identifier: string, code: string): Promise<boolean> {
    const otp = await this.otpRepository.findOne({
      where: {
        identifier,
        code,
        isUsed: false,
      },
      order: { createdAt: 'DESC' },
    });

    if (!otp) {
      return false;
    }

    // بررسی انقضا
    if (otp.expiresAt < new Date()) {
      throw new BadRequestException('کد OTP منقضی شده است');
    }

    // علامت‌گذاری به عنوان استفاده شده
    otp.isUsed = true;
    await this.otpRepository.save(otp);

    return true;
  }

  /**
   * حذف OTP های منقضی شده
   */
  async cleanupExpiredOTPs(): Promise<void> {
    await this.otpRepository.delete({
      expiresAt: LessThan(new Date()),
    });
  }
}

