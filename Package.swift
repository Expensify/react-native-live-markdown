// swift-tools-version: 6.0

import PackageDescription

let package = Package(
    name: "RNLiveMarkdown",
    platforms: [.iOS(.v15)],
    products: [
        .library(name: "RNLiveMarkdown", targets: ["RNLiveMarkdown"]),
    ],
    dependencies: [
        .package(name: "ReactNative", path: "../../../../xcframeworks"),
        .package(name: "React-GeneratedCode", path: "../../../ios"),
        .package(name: "RNWorklets", path: "../RNWorklets"),
    ],
    targets: [
        .target(
            name: "RNLiveMarkdown",
            dependencies: [.product(name: "ReactHeaders", package: "ReactNative"), .product(name: "ReactNativeHeaders", package: "ReactNative"), .product(name: "ReactNativeDependenciesHeaders", package: "ReactNative"), .product(name: "ReactAppHeaders", package: "React-GeneratedCode"), .product(name: "RNWorklets", package: "RNWorklets")],
            path: ".",
            sources: ["apple", "cpp"],
            publicHeadersPath: "include",
            cSettings: [.define("REACT_NATIVE_MINOR_VERSION", to: "88"), .headerSearchPath("cpp"), .headerSearchPath("apple"), .headerSearchPath("cpp/react/renderer/components/RNLiveMarkdownSpec"), .headerSearchPath("."), .unsafeFlags(["-include", "react-native-spm-prefix.h"])],
            cxxSettings: [.define("REACT_NATIVE_MINOR_VERSION", to: "88"), .headerSearchPath("cpp"), .headerSearchPath("apple"), .headerSearchPath("cpp/react/renderer/components/RNLiveMarkdownSpec"), .headerSearchPath("."), .unsafeFlags(["-include", "react-native-spm-prefix.h"]), .define("DEBUG", .when(configuration: .debug)), .define("NDEBUG", .when(configuration: .release))],
            linkerSettings: [.linkedFramework("UIKit"), .linkedFramework("Foundation"), .linkedFramework("CoreGraphics")]
        ),
    ],
    cxxLanguageStandard: .cxx20
)
