import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    author: {
      type: String,
      required: true,
      trim: true,
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    text: {
      type: String,
      required: [true, 'Comentariul nu poate fi gol.'],
      trim: true,
      maxlength: [1000, 'Comentariul nu poate depăși 1000 de caractere.'],
    },
  },
  {
    timestamps: true,
  }
);

const vlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Titlul vlog-ului este obligatoriu.'],
      trim: true,
      maxlength: [140, 'Titlul nu poate depăși 140 de caractere.'],
    },
    description: {
      type: String,
      required: [true, 'Descrierea vlog-ului este obligatorie.'],
      trim: true,
      maxlength: [4000, 'Descrierea nu poate depăși 4000 de caractere.'],
    },
    creator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    creatorName: {
      type: String,
      required: true,
      trim: true,
    },
    views: {
      type: Number,
      default: 0,
      min: 0,
    },
    likes: {
      type: Number,
      default: 0,
      min: 0,
      index: true,
    },
    likedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    tags: {
      type: [String],
      default: ['IT'],
      index: true,
    },
    thumbnail: {
      type: String,
      default: '',
    },
    videoUrl: {
      type: String,
      default: '',
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

function formatRelativeTime(date) {
  const diffMs = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

vlogSchema.methods.toClientJSON = function toClientJSON() {
  return {
    id: this._id.toString(),
    title: this.title,
    description: this.description,
    creatorId: this.creator?._id ? this.creator._id.toString() : this.creator.toString(),
    creatorName: this.creatorName,
    views: this.views,
    likes: this.likes,
    likedBy: (this.likedBy || []).map((id) => id.toString()),
    tags: this.tags || [],
    thumbnail: this.thumbnail || '',
    videoUrl: this.videoUrl || '',
    createdAt: this.createdAt,
    timeAgo: formatRelativeTime(this.createdAt),
    comments: (this.comments || [])
      .slice()
      .reverse()
      .map((c) => ({
        id: c._id.toString(),
        author: c.author,
        text: c.text,
        createdAt: formatRelativeTime(c.createdAt),
      })),
  };
};

export const Vlog = mongoose.model('Vlog', vlogSchema);
