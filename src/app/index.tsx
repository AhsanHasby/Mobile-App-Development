import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function App() {
  const [categories, setCategories] = useState<any[]>([]);
  const [status, setStatus] = useState(true);

  const fetchCategories = async () => {
    try {
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );

      const data = await response.json();

      setCategories(data.categories);
    } catch (error) {
      console.log("Error fetching categories:", error);
    } finally {
      setStatus(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  if (status) {
    return (
      <View>
        <Text>Categories Loading...</Text>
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
      >Meal Categories</Text>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.idCategory}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => {
              router.push({
                pathname: "/Meals",
                params: {
                  category: item.strCategory,
                },
              });
            }}
          >
            <View style={{ alignItems: "center" }}>
              <Image
                source={{ uri: item.strCategoryThumb }}
                style={{
                  width: "80%",
                  height: 150,
                  marginTop: 10,
                  marginBottom: 10,
                }}
              />
            </View>

            <Text
              style={{
                width: "100%",
                fontSize: 23,
                textAlign: "center",
              }}>
              {item.strCategory}</Text>

          </TouchableOpacity>
        )}
      />
    </View>
  );
}