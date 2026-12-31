import React from 'react';
import {View} from 'react-native';

export function RutinProgramSkeleton(): React.JSX.Element {
  return (
    <View className="p-4 gap-3">
      {[1, 2, 3, 4].map(n => (
        <View
          key={n}
          className="bg-white rounded-2xl border border-slate-100 p-3 flex-row gap-3">
          <View className="w-28 h-24 rounded-xl bg-slate-200 animate-pulse" />
          <View className="flex-1 justify-between py-1">
            <View className="gap-2">
              <View className="w-3/4 h-3 bg-slate-200 rounded animate-pulse" />
              <View className="w-1/2 h-2.5 bg-slate-200 rounded animate-pulse" />
            </View>
            <View className="w-full h-2 bg-slate-200 rounded animate-pulse" />
          </View>
        </View>
      ))}
    </View>
  );
}
