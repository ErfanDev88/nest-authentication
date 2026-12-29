import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import config from 'config'
import { User, userSchema } from './schema/user.schema.js';
import { JwtModule } from '@nestjs/jwt';
import { PasswordHasher } from '@nestjs/authentication';


@Module({
  providers: [{ provide: PasswordHasher, useValue: new PasswordHasher() }],
  exports: [PasswordHasher],
})
class HasherModule {}

@Module({
  imports: [
    HasherModule,
    MongooseModule.forRoot(config.get("database.url")),
    MongooseModule.forFeatureAsync([{
      name: User.name,
      imports: [HasherModule],
      inject: [PasswordHasher],
      useFactory: (passwordHasher: PasswordHasher)=>{
        const schema = userSchema;
        schema.pre('save', async function() {
          const hashedPass = await passwordHasher.hash(this.password)
          this.password = hashedPass
        })
        return schema
      }
    }]),
    JwtModule.register({
      secret: config.get("jwt_secret"),
      signOptions:{
        expiresIn: "1m"
      }
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
