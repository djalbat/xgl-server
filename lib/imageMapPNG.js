"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return imageMapPNG;
    }
});
const _jimp = /*#__PURE__*/ _interop_require_default(require("jimp"));
const _necessary = require("necessary");
const _constants = require("./constants");
const _names = require("./utilities/names");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const { whilst } = _necessary.asynchronousUtilities, { readDirectory } = _necessary.fileSystemUtilities;
const Image = _jimp.default; ///
function imageMapPNG(names, imageDirectoryPath, overlayImageSize, response) {
    const namesLength = names.length;
    if (namesLength === 0) {
        names = readDirectory(imageDirectoryPath);
    }
    names = (0, _names.removeHiddenNames)(names);
    const dimension = (0, _names.dimensionFromNames)(names);
    createImageMap(dimension, overlayImageSize, (imageMap)=>{
        const context = {
            dimension,
            names,
            imageMap,
            overlayImageSize,
            imageDirectoryPath
        };
        whilst(compositeCallback, ()=>{
            const { MIME_PNG } = _jimp.default, { imageMap } = context;
            imageMap.getBuffer(MIME_PNG, (error, buffer)=>{
                response.setHeader(_constants.CONTENT_TYPE, MIME_PNG);
                response.write(buffer);
                response.end();
            });
        }, context);
    });
}
function createImageMap(dimension, overlayImageSize, callback) {
    const size = dimension * overlayImageSize, width = size, height = size, background = _constants.TRANSPARENT;
    new Image(width, height, background, (error, imageMap)=>{
        callback(imageMap);
    });
}
function compositeCallback(next, done, context, index) {
    const { names, dimension, imageMap, overlayImageSize, imageDirectoryPath } = context, namesLength = names.length, lastIndex = namesLength - 1;
    if (index > lastIndex) {
        done();
        return;
    }
    const name = names[index], path = `${imageDirectoryPath}/${name}`;
    _jimp.default.read(path, (error, overlayImage)=>{
        resizeOverlayImage(overlayImage, overlayImageSize, (overlayImage)=>{
            const x = index % dimension * overlayImageSize, y = (dimension - 1 - Math.floor(index / dimension)) * overlayImageSize;
            imageMap.composite(overlayImage, x, y, (error, imageMap)=>{
                Object.assign(context, {
                    imageMap
                });
                next();
            });
        });
    });
}
function resizeOverlayImage(image, overlayImageSize, callback) {
    const width = overlayImageSize, height = overlayImageSize; ///
    image.resize(width, height, (error, overlayImage)=>{
        callback(overlayImage);
    });
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL3NyYy9pbWFnZU1hcFBORy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IGppbXAgZnJvbSBcImppbXBcIjtcblxuaW1wb3J0IHsgYXN5bmNocm9ub3VzVXRpbGl0aWVzLCBmaWxlU3lzdGVtVXRpbGl0aWVzIH0gZnJvbSBcIm5lY2Vzc2FyeVwiO1xuXG5pbXBvcnQgeyBUUkFOU1BBUkVOVCwgQ09OVEVOVF9UWVBFIH0gZnJvbSBcIi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyByZW1vdmVIaWRkZW5OYW1lcywgZGltZW5zaW9uRnJvbU5hbWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL25hbWVzXCI7XG5cbmNvbnN0IHsgd2hpbHN0IH0gPSBhc3luY2hyb25vdXNVdGlsaXRpZXMsXG4gICAgICB7IHJlYWREaXJlY3RvcnkgfSA9IGZpbGVTeXN0ZW1VdGlsaXRpZXM7XG5cbmNvbnN0IEltYWdlID0gamltcDsgLy8vXG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGltYWdlTWFwUE5HKG5hbWVzLCBpbWFnZURpcmVjdG9yeVBhdGgsIG92ZXJsYXlJbWFnZVNpemUsIHJlc3BvbnNlKSB7XG4gIGNvbnN0IG5hbWVzTGVuZ3RoID0gbmFtZXMubGVuZ3RoO1xuXG4gIGlmIChuYW1lc0xlbmd0aCA9PT0gMCkge1xuICAgIG5hbWVzID0gcmVhZERpcmVjdG9yeShpbWFnZURpcmVjdG9yeVBhdGgpO1xuICB9XG5cbiAgbmFtZXMgPSByZW1vdmVIaWRkZW5OYW1lcyhuYW1lcyk7XG5cbiAgY29uc3QgZGltZW5zaW9uID0gZGltZW5zaW9uRnJvbU5hbWVzKG5hbWVzKTtcblxuICBjcmVhdGVJbWFnZU1hcChkaW1lbnNpb24sIG92ZXJsYXlJbWFnZVNpemUsIChpbWFnZU1hcCkgPT4ge1xuICAgIGNvbnN0IGNvbnRleHQgPSB7XG4gICAgICBkaW1lbnNpb24sXG4gICAgICBuYW1lcyxcbiAgICAgIGltYWdlTWFwLFxuICAgICAgb3ZlcmxheUltYWdlU2l6ZSxcbiAgICAgIGltYWdlRGlyZWN0b3J5UGF0aFxuICAgIH07XG5cbiAgICB3aGlsc3QoY29tcG9zaXRlQ2FsbGJhY2ssICgpID0+IHtcbiAgICAgIGNvbnN0IHsgTUlNRV9QTkcgfSA9IGppbXAsXG4gICAgICAgICAgICB7IGltYWdlTWFwIH0gPSBjb250ZXh0O1xuXG4gICAgICBpbWFnZU1hcC5nZXRCdWZmZXIoTUlNRV9QTkcsIChlcnJvciwgYnVmZmVyKSA9PiB7XG4gICAgICAgIHJlc3BvbnNlLnNldEhlYWRlcihDT05URU5UX1RZUEUsIE1JTUVfUE5HKTtcblxuICAgICAgICByZXNwb25zZS53cml0ZShidWZmZXIpO1xuXG4gICAgICAgIHJlc3BvbnNlLmVuZCgpO1xuICAgICAgfSk7XG4gICAgfSwgY29udGV4dCk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVJbWFnZU1hcChkaW1lbnNpb24sIG92ZXJsYXlJbWFnZVNpemUsIGNhbGxiYWNrKSB7XG4gIGNvbnN0IHNpemUgPSBkaW1lbnNpb24gKiBvdmVybGF5SW1hZ2VTaXplLFxuICAgICAgICB3aWR0aCA9IHNpemUsXHQvLy9cbiAgICAgICAgaGVpZ2h0ID0gc2l6ZSxcdC8vL1xuICAgICAgICBiYWNrZ3JvdW5kID0gVFJBTlNQQVJFTlQ7XG5cbiAgICBuZXcgSW1hZ2Uod2lkdGgsIGhlaWdodCwgYmFja2dyb3VuZCwgKGVycm9yLCBpbWFnZU1hcCkgPT4ge1xuICAgICAgY2FsbGJhY2soaW1hZ2VNYXApO1xuICAgIH0pO1xuICB9XG5cbmZ1bmN0aW9uIGNvbXBvc2l0ZUNhbGxiYWNrKG5leHQsIGRvbmUsIGNvbnRleHQsIGluZGV4KSB7XG4gIGNvbnN0IHsgbmFtZXMsIGRpbWVuc2lvbiwgaW1hZ2VNYXAsIG92ZXJsYXlJbWFnZVNpemUsIGltYWdlRGlyZWN0b3J5UGF0aCB9ID0gY29udGV4dCxcbiAgICAgICAgbmFtZXNMZW5ndGggPSBuYW1lcy5sZW5ndGgsXG4gICAgICAgIGxhc3RJbmRleCA9IG5hbWVzTGVuZ3RoIC0gMTtcblxuICBpZiAoaW5kZXggPiBsYXN0SW5kZXgpIHtcbiAgICBkb25lKCk7XG5cbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBuYW1lID0gbmFtZXNbaW5kZXhdLFxuICAgICAgICBwYXRoID0gYCR7aW1hZ2VEaXJlY3RvcnlQYXRofS8ke25hbWV9YDtcblxuICBqaW1wLnJlYWQocGF0aCwgKGVycm9yLCBvdmVybGF5SW1hZ2UpID0+IHtcbiAgICByZXNpemVPdmVybGF5SW1hZ2Uob3ZlcmxheUltYWdlLCBvdmVybGF5SW1hZ2VTaXplLCAob3ZlcmxheUltYWdlKSA9PiB7XG4gICAgICBjb25zdCB4ID0gKGluZGV4ICUgZGltZW5zaW9uKSAqIG92ZXJsYXlJbWFnZVNpemUsXG4gICAgICAgICAgICB5ID0gKChkaW1lbnNpb24gLSAxKSAtIE1hdGguZmxvb3IoaW5kZXggLyBkaW1lbnNpb24pKSAqIG92ZXJsYXlJbWFnZVNpemU7XG5cbiAgICAgIGltYWdlTWFwLmNvbXBvc2l0ZShvdmVybGF5SW1hZ2UsIHgsIHksIChlcnJvciwgaW1hZ2VNYXApID0+IHtcbiAgICAgICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICAgICAgaW1hZ2VNYXBcbiAgICAgICAgfSk7XG5cbiAgICAgICAgbmV4dCgpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZXNpemVPdmVybGF5SW1hZ2UoaW1hZ2UsIG92ZXJsYXlJbWFnZVNpemUsIGNhbGxiYWNrKSB7XG4gIGNvbnN0IHdpZHRoID0gb3ZlcmxheUltYWdlU2l6ZSwgLy8vXG4gICAgICAgIGhlaWdodCA9IG92ZXJsYXlJbWFnZVNpemU7ICAvLy9cblxuICBpbWFnZS5yZXNpemUod2lkdGgsIGhlaWdodCwgKGVycm9yLCBvdmVybGF5SW1hZ2UpID0+IHtcbiAgICBjYWxsYmFjayhvdmVybGF5SW1hZ2UpO1xuICB9KTtcbn1cbiJdLCJuYW1lcyI6WyJpbWFnZU1hcFBORyIsIndoaWxzdCIsImFzeW5jaHJvbm91c1V0aWxpdGllcyIsInJlYWREaXJlY3RvcnkiLCJmaWxlU3lzdGVtVXRpbGl0aWVzIiwiSW1hZ2UiLCJqaW1wIiwibmFtZXMiLCJpbWFnZURpcmVjdG9yeVBhdGgiLCJvdmVybGF5SW1hZ2VTaXplIiwicmVzcG9uc2UiLCJuYW1lc0xlbmd0aCIsImxlbmd0aCIsInJlbW92ZUhpZGRlbk5hbWVzIiwiZGltZW5zaW9uIiwiZGltZW5zaW9uRnJvbU5hbWVzIiwiY3JlYXRlSW1hZ2VNYXAiLCJpbWFnZU1hcCIsImNvbnRleHQiLCJjb21wb3NpdGVDYWxsYmFjayIsIk1JTUVfUE5HIiwiZ2V0QnVmZmVyIiwiZXJyb3IiLCJidWZmZXIiLCJzZXRIZWFkZXIiLCJDT05URU5UX1RZUEUiLCJ3cml0ZSIsImVuZCIsImNhbGxiYWNrIiwic2l6ZSIsIndpZHRoIiwiaGVpZ2h0IiwiYmFja2dyb3VuZCIsIlRSQU5TUEFSRU5UIiwibmV4dCIsImRvbmUiLCJpbmRleCIsImxhc3RJbmRleCIsIm5hbWUiLCJwYXRoIiwicmVhZCIsIm92ZXJsYXlJbWFnZSIsInJlc2l6ZU92ZXJsYXlJbWFnZSIsIngiLCJ5IiwiTWF0aCIsImZsb29yIiwiY29tcG9zaXRlIiwiT2JqZWN0IiwiYXNzaWduIiwiaW1hZ2UiLCJyZXNpemUiXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQWNBOzs7ZUFBd0JBOzs7NkRBWlA7MkJBRTBDOzJCQUVqQjt1QkFDWTs7Ozs7O0FBRXRELE1BQU0sRUFBRUMsTUFBTSxFQUFFLEdBQUdDLGdDQUFxQixFQUNsQyxFQUFFQyxhQUFhLEVBQUUsR0FBR0MsOEJBQW1CO0FBRTdDLE1BQU1DLFFBQVFDLGFBQUksRUFBRSxHQUFHO0FBRVIsU0FBU04sWUFBWU8sS0FBSyxFQUFFQyxrQkFBa0IsRUFBRUMsZ0JBQWdCLEVBQUVDLFFBQVE7SUFDdkYsTUFBTUMsY0FBY0osTUFBTUssTUFBTTtJQUVoQyxJQUFJRCxnQkFBZ0IsR0FBRztRQUNyQkosUUFBUUosY0FBY0s7SUFDeEI7SUFFQUQsUUFBUU0sSUFBQUEsd0JBQWlCLEVBQUNOO0lBRTFCLE1BQU1PLFlBQVlDLElBQUFBLHlCQUFrQixFQUFDUjtJQUVyQ1MsZUFBZUYsV0FBV0wsa0JBQWtCLENBQUNRO1FBQzNDLE1BQU1DLFVBQVU7WUFDZEo7WUFDQVA7WUFDQVU7WUFDQVI7WUFDQUQ7UUFDRjtRQUVBUCxPQUFPa0IsbUJBQW1CO1lBQ3hCLE1BQU0sRUFBRUMsUUFBUSxFQUFFLEdBQUdkLGFBQUksRUFDbkIsRUFBRVcsUUFBUSxFQUFFLEdBQUdDO1lBRXJCRCxTQUFTSSxTQUFTLENBQUNELFVBQVUsQ0FBQ0UsT0FBT0M7Z0JBQ25DYixTQUFTYyxTQUFTLENBQUNDLHVCQUFZLEVBQUVMO2dCQUVqQ1YsU0FBU2dCLEtBQUssQ0FBQ0g7Z0JBRWZiLFNBQVNpQixHQUFHO1lBQ2Q7UUFDRixHQUFHVDtJQUNMO0FBQ0Y7QUFFQSxTQUFTRixlQUFlRixTQUFTLEVBQUVMLGdCQUFnQixFQUFFbUIsUUFBUTtJQUMzRCxNQUFNQyxPQUFPZixZQUFZTCxrQkFDbkJxQixRQUFRRCxNQUNSRSxTQUFTRixNQUNURyxhQUFhQyxzQkFBVztJQUU1QixJQUFJNUIsTUFBTXlCLE9BQU9DLFFBQVFDLFlBQVksQ0FBQ1YsT0FBT0w7UUFDM0NXLFNBQVNYO0lBQ1g7QUFDRjtBQUVGLFNBQVNFLGtCQUFrQmUsSUFBSSxFQUFFQyxJQUFJLEVBQUVqQixPQUFPLEVBQUVrQixLQUFLO0lBQ25ELE1BQU0sRUFBRTdCLEtBQUssRUFBRU8sU0FBUyxFQUFFRyxRQUFRLEVBQUVSLGdCQUFnQixFQUFFRCxrQkFBa0IsRUFBRSxHQUFHVSxTQUN2RVAsY0FBY0osTUFBTUssTUFBTSxFQUMxQnlCLFlBQVkxQixjQUFjO0lBRWhDLElBQUl5QixRQUFRQyxXQUFXO1FBQ3JCRjtRQUVBO0lBQ0Y7SUFFQSxNQUFNRyxPQUFPL0IsS0FBSyxDQUFDNkIsTUFBTSxFQUNuQkcsT0FBTyxHQUFHL0IsbUJBQW1CLENBQUMsRUFBRThCLE1BQU07SUFFNUNoQyxhQUFJLENBQUNrQyxJQUFJLENBQUNELE1BQU0sQ0FBQ2pCLE9BQU9tQjtRQUN0QkMsbUJBQW1CRCxjQUFjaEMsa0JBQWtCLENBQUNnQztZQUNsRCxNQUFNRSxJQUFJLEFBQUNQLFFBQVF0QixZQUFhTCxrQkFDMUJtQyxJQUFJLEFBQUMsQ0FBQSxBQUFDOUIsWUFBWSxJQUFLK0IsS0FBS0MsS0FBSyxDQUFDVixRQUFRdEIsVUFBUyxJQUFLTDtZQUU5RFEsU0FBUzhCLFNBQVMsQ0FBQ04sY0FBY0UsR0FBR0MsR0FBRyxDQUFDdEIsT0FBT0w7Z0JBQzdDK0IsT0FBT0MsTUFBTSxDQUFDL0IsU0FBUztvQkFDckJEO2dCQUNGO2dCQUVBaUI7WUFDRjtRQUNGO0lBQ0Y7QUFDRjtBQUVBLFNBQVNRLG1CQUFtQlEsS0FBSyxFQUFFekMsZ0JBQWdCLEVBQUVtQixRQUFRO0lBQzNELE1BQU1FLFFBQVFyQixrQkFDUnNCLFNBQVN0QixrQkFBbUIsR0FBRztJQUVyQ3lDLE1BQU1DLE1BQU0sQ0FBQ3JCLE9BQU9DLFFBQVEsQ0FBQ1QsT0FBT21CO1FBQ2xDYixTQUFTYTtJQUNYO0FBQ0YifQ==