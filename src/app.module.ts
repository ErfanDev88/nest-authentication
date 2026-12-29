import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import config from 'config'
import { User, userSchema } from './schema/user.schema.js';

@Module({
  imports: [
    MongooseModule.forRoot(config.get("database.url")),
    MongooseModule.forFeatureAsync([{
      name: User.name,
      useFactory: ()=>{
        const schema = userSchema;
        schema.pre('save', async function() {
          this.password = "fs"
        })
        return schema
      }
    }])
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
