import { Resolver, Query, Arg, Mutation, InputType, Field } from "type-graphql";
import { Country } from "../entities/Country";


@InputType()
class CountryInput {
    @Field()
    name: string;

    @Field()
    code: string;

    @Field()
    emoji: string;

    @Field()
    continent: string;
}


@Resolver(Country)
export default class CountryResolver {
    @Query(() => [Country])
    async getAllCountries() {
        const countries = await Country.find();
        return countries;
    }

    @Query(() => Country)
    async getCountryByCode(@Arg("code") code: string) {
        const country = await Country.findOneByOrFail({ code });
        return country;

    }

    @Query(() => [Country])
    async getCountriesByContinent(@Arg("continent") continent: string) {
        const countries = await Country.find({
            where: {
                continent: continent,
            },
});
        return countries;
    }

    @Mutation(() => Country)
    async createCountry(@Arg("data") data: CountryInput) {
        const country = Country.create({...data});
        await country.save();
        return await Country.findOneByOrFail({ id: country.id });
    }

}