import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    FlatList,
    Image,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Meals() {
    const { category } = useLocalSearchParams();

    const [meals, setMeals] = useState<any[]>([]);
    const [status, setStatus] = useState(true);

    const fetchMeals = async () => {
        try {
            const response = await fetch(
                `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
            );

            const data = await response.json();

            setMeals(data.meals || []);
        } catch (error) {
            console.log("Error fetching meals:", error);
        } finally {
            setStatus(false);
        }
    };

    useEffect(() => {
        fetchMeals();
    }, [category]);

    if (status) {
        return (
            <View>
                <Text>Meals Loading...</Text>
            </View>
        );
    }

    return (
        <View>
            <Text
                style={{
                    backgroundColor: "white",
                    fontSize: 25,
                    fontStyle: "italic",

                }}
            >{category} Meals</Text>

            <FlatList
                data={meals}
                keyExtractor={(item) => item.idMeal}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        onPress={() =>
                            router.push({
                                pathname: "/MealDetails",
                                params: {
                                    id: item.idMeal,
                                },
                            })
                        }
                    >
                        <View style={{ alignItems: "center" }}>
                            <Image
                                source={{ uri: item.strMealThumb }}
                                style={{
                                    width: "80%",
                                    height: 150,
                                    marginTop: 10,
                                    marginBottom: 10,
                                }}
                            />
                        </View>

                        <Text style={{
                            width: "100%",
                            fontSize: 23,
                            textAlign: "center",
                        }}
                        >{item.strMeal}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}