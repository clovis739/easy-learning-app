import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Image } from 'expo-image';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PageTitleHeader } from '@/components/navigation/page-title-header';
import { ProfileFormField } from '@/components/profile/profile-form-field';
import { profileUser } from '@/constants/profile';
import { Color, FontFamily } from '@/constants/theme';

const degreeOptions = ['HND', 'BTS', 'Bachelor', 'Masters'];
const levelOptions = ['100', '200', '300', '400'];
const countryOptions = ['Cameroon', 'Nigeria', 'Ghana', 'United States'];
const telephoneOptions = ['+237', '+234', '+233', '+1'];

export function EditProfileScreen() {
  const [form, setForm] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: profileUser.email,
    degreeProgram: 'HND',
    level: '200',
    country: 'Cameroon',
    telephone: '+237',
    city: '',
    address: '',
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <View style={styles.screen}>
      <PageTitleHeader title="Edit Profile" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileBlock}>
          <View>
            <Image contentFit="cover" source={profileUser.avatar} style={styles.avatar} />
            <View style={styles.cameraBadge}>
              <FontAwesome color="#B5602A" name="camera" size={22} />
            </View>
          </View>
          <Text style={styles.name}>{profileUser.name}</Text>
          <Text style={styles.email}>{profileUser.email}</Text>
        </View>

        <View style={styles.formGrid}>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="First Name"
              onChangeText={(value) => updateField('firstName', value)}
              placeholder="First Name"
              value={form.firstName}
            />
          </View>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="Last Name"
              onChangeText={(value) => updateField('lastName', value)}
              placeholder="Last Name"
              value={form.lastName}
            />
          </View>
          <View style={styles.fullWidth}>
            <ProfileFormField
              label="Email Address"
              onChangeText={(value) => updateField('email', value)}
              placeholder="Email address"
              value={form.email}
            />
          </View>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="Degree Program"
              onChangeText={(value) => updateField('degreeProgram', value)}
              options={degreeOptions}
              placeholder="HND"
              value={form.degreeProgram}
            />
          </View>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="Level"
              onChangeText={(value) => updateField('level', value)}
              options={levelOptions}
              placeholder="200"
              value={form.level}
            />
          </View>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="Country"
              onChangeText={(value) => updateField('country', value)}
              options={countryOptions}
              placeholder="Cameroon"
              value={form.country}
            />
          </View>
          <View style={styles.halfWidth}>
            <ProfileFormField
              label="Telephone"
              onChangeText={(value) => updateField('telephone', value)}
              options={telephoneOptions}
              placeholder="+237"
              value={form.telephone}
            />
          </View>
          <View style={styles.fullWidth}>
            <ProfileFormField
              label="City"
              onChangeText={(value) => updateField('city', value)}
              placeholder="Enter your City"
              value={form.city}
            />
          </View>
          <View style={styles.fullWidth}>
            <ProfileFormField
              label="Address (Optional)"
              onChangeText={(value) => updateField('address', value)}
              placeholder="Address"
              value={form.address}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: Color.background,
    flex: 1,
  },
  content: {
    paddingBottom: 130,
    paddingHorizontal: 28,
  },
  profileBlock: {
    alignItems: 'center',
    marginTop: 18,
  },
  avatar: {
    borderRadius: 999,
    height: 112,
    width: 112,
  },
  cameraBadge: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 14,
    height: 46,
    justifyContent: 'center',
    left: 33,
    position: 'absolute',
    top: 33,
    width: 46,
  },
  name: {
    color: Color.black,
    fontFamily: FontFamily.poppins.semiBold,
    fontSize: 21,
    lineHeight: 29,
    marginTop: 12,
  },
  email: {
    color: '#9B9B9B',
    fontFamily: FontFamily.poppins.medium,
    fontSize: 12,
    lineHeight: 18,
  },
  formGrid: {
    columnGap: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 28,
    rowGap: 14,
  },
  fullWidth: {
    width: '100%',
  },
  halfWidth: {
    width: '47%',
  },
});
