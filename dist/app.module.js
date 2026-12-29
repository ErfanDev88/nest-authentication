var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { MongooseModule } from '@nestjs/mongoose';
import config from 'config';
import { User, userSchema } from './schema/user.schema.js';
import { JwtModule } from '@nestjs/jwt';
import { PasswordHasher } from '@nestjs/authentication';
let HasherModule = class HasherModule {
};
HasherModule = __decorate([
    Module({
        providers: [{ provide: PasswordHasher, useValue: new PasswordHasher() }],
        exports: [PasswordHasher],
    })
], HasherModule);
let AppModule = class AppModule {
};
AppModule = __decorate([
    Module({
        imports: [
            HasherModule,
            MongooseModule.forRoot(config.get("database.url")),
            MongooseModule.forFeatureAsync([{
                    name: User.name,
                    imports: [HasherModule],
                    inject: [PasswordHasher],
                    useFactory: (passwordHasher) => {
                        const schema = userSchema;
                        schema.pre('save', async function () {
                            const hashedPass = await passwordHasher.hash(this.password);
                            this.password = hashedPass;
                        });
                        return schema;
                    }
                }]),
            JwtModule.register({
                secret: config.get("jwt_secret"),
                signOptions: {
                    expiresIn: "1m"
                }
            })
        ],
        controllers: [AppController],
        providers: [AppService],
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map