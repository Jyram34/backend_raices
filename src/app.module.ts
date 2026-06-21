import { Module } from '@nestjs/common';
import { PrismaService } from './services/prisma/prisma.service';
import { UserModule } from './modules/user/user.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    UserModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [],
  providers: [PrismaService,],
})
export class AppModule {}
